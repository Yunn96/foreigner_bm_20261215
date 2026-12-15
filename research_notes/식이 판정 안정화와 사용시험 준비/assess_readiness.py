"""Apply the criteria recorded BEFORE repairs; no source interpretation or edits."""
import datetime, hashlib, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
def read(name): return json.loads((HERE / name).read_text())
def sha(name): return hashlib.sha256((HERE / name).read_bytes()).hexdigest()
criteria = read('acceptance_criteria.json')
assert sha('protocol.md') == criteria['protocolSha256'], 'Predeclared protocol changed'
comparison = read('comparison_fresh.json')
integration = read('integration_summary.json')
technical = read('final_validation.json')
implementation = read('implementation_validation.json')
followup = read('followup_regression.json')
repair = read('repair_regression.json')
scope = read('prospective_scope_regression.json')
gates = {}
details = []
for arm in ['probability', 'risk_targeted']:
    rows = [r for r in comparison['cases'] if r['sampleArm'] == arm]
    measured = {
        'definiteExplorationExposedPairs': sum(o['definiteExploreAllLeak'] for r in rows for o in r['options'].values()),
        'possibleReferenceAppFailUnadjudicatedPairs': sum(o['potentialOverExclusionUnconfirmed'] for r in rows for o in r['options'].values()),
        'requiredSourceScopeUnassessedExplorationVisiblePairs': sum(not o['comparisonAssessable'] and o['pool']['explore_all']['visible'] for r in rows for o in r['options'].values()),
    }
    gates[arm] = {name: {'maximum': limit, 'observed': measured[name], 'pass': measured[name] <= limit} for name, limit in criteria['freshDietaryGate'].items()}
    for r in rows:
        for option, o in r['options'].items():
            reasons = []
            if o['definiteExploreAllLeak']: reasons.append('definite_reference_exploration_exposure')
            if o['potentialOverExclusionUnconfirmed']: reasons.append('possible_reference_app_fail_unadjudicated')
            if not o['comparisonAssessable'] and o['pool']['explore_all']['visible']: reasons.append('required_source_scope_unassessed_exploration_visible')
            if reasons: details.append({'caseId': r['caseId'], 'foodId': r['foodId'], 'nameEn': r['nameEn'], 'optionId': option, 'sampleArm': arm, 'gateSignals': reasons, 'confirmedDefect': False})
implementation_ready = all([
    integration['status'] == 'PASS', technical['status'] == 'PASS',
    implementation['tests']['failed'] == 0, implementation['browser']['passed'],
    followup['status'] == 'PASS', repair['allPassed'], scope['passed'] == 33,
    integration['noNewPositiveSuitability'], integration['priorExistingExclusionsPreservedByCommonRules'],
])
dietary_gate_pass = all(check['pass'] for arm in gates.values() for check in arm.values())
result = {
    'assessedAt': datetime.datetime.now(datetime.timezone.utc).isoformat(),
    'criteriaDefinedAt': criteria['definedAt'], 'criteriaSha256': sha('acceptance_criteria.json'),
    'criteriaChangedAfterResults': False,
    'implementationAndFlowReadyForControlledUsabilityTest': implementation_ready,
    'freshDietaryReliabilityGatePassed': dietary_gate_pass,
    'freshGatesByArm': gates, 'unadjudicatedGateSignals': details,
    'meaning': 'A functional usability test can assess country choice, filter understanding, candidate transparency and Maps query handoff. It cannot establish real dietary suitability. Failure of the fresh dietary gate blocks claiming dietary reliability readiness.',
    'limits': ['Only nine explicit ingredient exclusion predicates audited; other 110 options not cleared', 'No venue, allergy, clinical or religious suitability clearance', 'UNKNOWN is not absence or a safe result', 'Ingredient definitions were reread; all dish sources were not reread', 'Fresh differences remain unadjudicated and are not confirmed defects', 'Probability and targeted-risk arms remain separate; no overall accuracy percentage', 'No user recruitment or external user test performed'],
    'nextStep': 'Controlled usability test of discovery and uncertainty understanding; keep dietary suitability decisions outside the tested claim. Review the frozen fresh signals separately before making reliability claims.',
    'artifactHashes': {name: sha(name) for name in ['comparison_fresh.json', 'integration_summary.json', 'final_validation.json', 'implementation_validation.json', 'followup_regression.json', 'repair_regression.json', 'prospective_scope_regression.json']},
}
(HERE / 'readiness_assessment.json').write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
print(json.dumps({k: result[k] for k in ['implementationAndFlowReadyForControlledUsabilityTest', 'freshDietaryReliabilityGatePassed', 'freshGatesByArm']}, ensure_ascii=False, indent=2))
