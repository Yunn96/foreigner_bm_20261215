/**
 * Research-to-MVP bridge, reviewed 2026-11-02.
 * Only these explicit exclusion predicates imply a conflict with the displayed
 * broader selection. They do not imply suitability and never create TRUE.
 * Exact full parameter equality prevents a reused profile ID changing meaning.
 * Ingredient navigation groups and labels are never classification rules.
 */
export const OPTION_POLICY = Object.freeze({
  "E001": {
    "selectionScopeKo": "동물 몸에서 나온 재료·달걀·유제품·꿀을 제외합니다. 원료가 모두 확인됐다는 뜻은 아닙니다.",
    "selectionScopeEn": "Exclude animal body ingredients, eggs, dairy and honey. The complete composition remains unverified.",
    "screeningSupported": true,
    "documentedRecipeSuitabilitySupported": true,
    "positiveSuitabilitySupported": false,
    "referenceProfiles": [
      "REF_E001_v1",
      "REF2_001",
      "REF2_021",
      "REF2_039",
      "REF3_003",
      "REF3_027",
      "REF3_049"
    ]
  },
  "E002": {
    "selectionScopeKo": "동물의 살·도축 유래 재료를 제외합니다. 달걀·유제품은 이 원료 제외 조건에 포함하지 않습니다.",
    "selectionScopeEn": "Exclude animal flesh and slaughter-derived ingredients. Eggs and dairy are outside this ingredient exclusion.",
    "screeningSupported": true,
    "documentedRecipeSuitabilitySupported": true,
    "positiveSuitabilitySupported": false,
    "referenceProfiles": [
      "REF_E002_v1",
      "REF2_002",
      "REF2_022",
      "REF2_040",
      "REF3_010",
      "REF3_028",
      "REF3_050"
    ]
  },
  "E003": {
    "selectionScopeKo": "동물의 살·도축 유래 재료와 달걀을 제외합니다. 유제품은 이 원료 제외 조건에 포함하지 않습니다.",
    "selectionScopeEn": "Exclude animal flesh, slaughter-derived ingredients and eggs. Dairy is outside this ingredient exclusion.",
    "screeningSupported": true,
    "documentedRecipeSuitabilitySupported": true,
    "positiveSuitabilitySupported": false,
    "referenceProfiles": [
      "REF_E003_v1",
      "REF2_003",
      "REF2_023",
      "REF2_041",
      "REF3_011",
      "REF3_029",
      "REF3_051"
    ]
  },
  "E004": {
    "selectionScopeKo": "동물의 살·도축 유래 재료와 유제품을 제외합니다. 달걀은 이 원료 제외 조건에 포함하지 않습니다.",
    "selectionScopeEn": "Exclude animal flesh, slaughter-derived ingredients and dairy. Eggs are outside this ingredient exclusion.",
    "screeningSupported": true,
    "documentedRecipeSuitabilitySupported": true,
    "positiveSuitabilitySupported": false,
    "referenceProfiles": [
      "REF_E004_v1",
      "REF2_004",
      "REF2_024",
      "REF2_042",
      "REF3_012",
      "REF3_030",
      "REF3_052"
    ]
  },
  "E005": {
    "selectionScopeKo": "육상 동물의 고기·몸에서 나온 재료를 제외합니다. 해산물·달걀·유제품 등의 개인 허용 범위는 미설정입니다.",
    "selectionScopeEn": "Exclude land-animal flesh and body ingredients. Personal permissions for seafood, eggs and dairy remain unset.",
    "screeningSupported": true,
    "documentedRecipeSuitabilitySupported": true,
    "positiveSuitabilitySupported": false,
    "referenceProfiles": [
      "REF_E005_v1",
      "REF2_005",
      "REF2_025",
      "REF2_043",
      "REF3_014",
      "REF3_037",
      "REF3_053"
    ]
  },
  "P001": {
    "selectionScopeKo": "돼지고기·돼지 내장·뼈·지방·육수처럼 돼지 몸에서 나온 재료를 제외합니다. 할랄 판정은 아닙니다.",
    "selectionScopeEn": "Exclude pork and explicit pig body ingredients, including offal, bones, fat and stock. This is not halal assessment.",
    "screeningSupported": true,
    "documentedRecipeSuitabilitySupported": true,
    "positiveSuitabilitySupported": false,
    "referenceProfiles": [
      "REF_P001_v1",
      "REF2_008",
      "REF2_027",
      "REF2_055",
      "REF3_019",
      "REF3_038",
      "REF3_067"
    ]
  },
  "P002": {
    "selectionScopeKo": "소고기·소 내장·뼈·지방·육수처럼 소 몸에서 나온 재료를 제외합니다. 우유는 이 조건에 포함하지 않습니다.",
    "selectionScopeEn": "Exclude beef and explicit cattle body ingredients, including offal, bones, fat and stock. Milk is outside this exclusion.",
    "screeningSupported": true,
    "documentedRecipeSuitabilitySupported": true,
    "positiveSuitabilitySupported": false,
    "referenceProfiles": [
      "REF_P002_v1",
      "REF2_009",
      "REF2_028",
      "REF2_049",
      "REF3_015",
      "REF3_045",
      "REF3_058"
    ]
  },
  "P003": {
    "selectionScopeKo": "어류·갑각류·연체동물에서 나온 재료를 제외합니다. 해조류는 제외하지 않으며 알레르기 적합 판정은 아닙니다.",
    "selectionScopeEn": "Exclude fish, crustacean and mollusc ingredients. Seaweed is outside this exclusion. Allergy suitability is not assessed.",
    "screeningSupported": true,
    "documentedRecipeSuitabilitySupported": true,
    "positiveSuitabilitySupported": false,
    "referenceProfiles": [
      "REF_P003_v1",
      "REF2_010",
      "REF2_031",
      "REF2_052",
      "REF3_013",
      "REF3_031",
      "REF3_064"
    ]
  },
  "P008": {
    "selectionScopeKo": "마늘·양파·파·리크·샬롯·차이브의 명시된 부분을 제외합니다. 복합 조미료·향미유 내부는 미확인입니다.",
    "selectionScopeEn": "Exclude explicitly named garlic, onion, scallion, leek, shallot and chive parts. Unspecified seasonings and flavoured oils remain unknown.",
    "screeningSupported": true,
    "documentedRecipeSuitabilitySupported": true,
    "positiveSuitabilitySupported": false,
    "referenceProfiles": [
      "REF_P008_v1",
      "REF2_019",
      "REF2_044",
      "REF3_004",
      "REF3_032",
      "REF3_054"
    ]
  }
});

const REVIEWED_PROFILES = {
  "REF_E001_v1": {
    "optionId": "E001",
    "parameters": {
      "excluded": "all animal-derived ingredients; no positive absence inference"
    }
  },
  "REF_E002_v1": {
    "optionId": "E002",
    "parameters": {
      "excluded": "animal flesh and slaughter-derived ingredients; egg and dairy permission does not cancel other exclusions"
    }
  },
  "REF_E003_v1": {
    "optionId": "E003",
    "parameters": {
      "excluded": "E002 exclusions plus eggs"
    }
  },
  "REF_E004_v1": {
    "optionId": "E004",
    "parameters": {
      "excluded": "E002 exclusions plus dairy"
    }
  },
  "REF_E005_v1": {
    "optionId": "E005",
    "parameters": {
      "excluded": "terrestrial animal flesh",
      "seafood_species_permissions": null,
      "other_permissions": null
    }
  },
  "REF_P001_v1": {
    "optionId": "P001",
    "parameters": {
      "excluded_ingredients": [
        "pork flesh"
      ],
      "other_porcine_derivatives": null
    }
  },
  "REF_P002_v1": {
    "optionId": "P002",
    "parameters": {
      "excluded_ingredients": [
        "beef flesh"
      ],
      "dairy_or_other_bovine_derivatives": null
    }
  },
  "REF_P003_v1": {
    "optionId": "P003",
    "parameters": {
      "excluded_ingredients": [
        "fish flesh",
        "crustaceans",
        "molluscs"
      ],
      "other_aquatic_animals": null
    }
  },
  "REF_P008_v1": {
    "optionId": "P008",
    "parameters": {
      "excluded_ingredients": [
        "garlic",
        "onion"
      ],
      "other_alliums_or_derivatives": null
    }
  },
  "REF2_001": {
    "optionId": "E001",
    "parameters": {
      "catalog_version": "0.1.0-proposal",
      "catalog_entry": "E001",
      "catalog_rule_pointer": "/entries/0/rule",
      "scenario": "fixed research reference ingredient-exclusion predicate; not an actual user profile",
      "clinical_safety_assessed": false,
      "clinical_safety_result": "UNKNOWN",
      "protein_presence_or_dose_inferred": false,
      "cross_contact_assessed": false,
      "certification_assessed": false,
      "quantity_threshold_assessed": false,
      "excluded_groups": [
        "animal body ingredients",
        "eggs",
        "explicit milk ingredients"
      ],
      "unresolved_origin_not_inferred": true
    }
  },
  "REF2_002": {
    "optionId": "E002",
    "parameters": {
      "catalog_version": "0.1.0-proposal",
      "catalog_entry": "E002",
      "catalog_rule_pointer": "/entries/1/rule",
      "scenario": "fixed research reference ingredient-exclusion predicate; not an actual user profile",
      "clinical_safety_assessed": false,
      "clinical_safety_result": "UNKNOWN",
      "protein_presence_or_dose_inferred": false,
      "cross_contact_assessed": false,
      "certification_assessed": false,
      "quantity_threshold_assessed": false,
      "excluded_groups": [
        "animal body / slaughter-derived ingredients"
      ],
      "eggs_and_dairy": "not excluded by this reference predicate"
    }
  },
  "REF2_003": {
    "optionId": "E003",
    "parameters": {
      "catalog_version": "0.1.0-proposal",
      "catalog_entry": "E003",
      "catalog_rule_pointer": "/entries/2/rule",
      "scenario": "fixed research reference ingredient-exclusion predicate; not an actual user profile",
      "clinical_safety_assessed": false,
      "clinical_safety_result": "UNKNOWN",
      "protein_presence_or_dose_inferred": false,
      "cross_contact_assessed": false,
      "certification_assessed": false,
      "quantity_threshold_assessed": false,
      "excluded_groups": [
        "animal body / slaughter-derived ingredients",
        "bird eggs"
      ],
      "dairy": "not excluded by this reference predicate"
    }
  },
  "REF2_004": {
    "optionId": "E004",
    "parameters": {
      "catalog_version": "0.1.0-proposal",
      "catalog_entry": "E004",
      "catalog_rule_pointer": "/entries/3/rule",
      "scenario": "fixed research reference ingredient-exclusion predicate; not an actual user profile",
      "clinical_safety_assessed": false,
      "clinical_safety_result": "UNKNOWN",
      "protein_presence_or_dose_inferred": false,
      "cross_contact_assessed": false,
      "certification_assessed": false,
      "quantity_threshold_assessed": false,
      "excluded_groups": [
        "animal body / slaughter-derived ingredients",
        "explicit milk ingredients"
      ],
      "eggs": "not excluded by this reference predicate"
    }
  },
  "REF2_005": {
    "optionId": "E005",
    "parameters": {
      "catalog_version": "0.1.0-proposal",
      "catalog_entry": "E005",
      "catalog_rule_pointer": "/entries/4/rule",
      "scenario": "fixed research reference ingredient-exclusion predicate; not an actual user profile",
      "clinical_safety_assessed": false,
      "clinical_safety_result": "UNKNOWN",
      "protein_presence_or_dose_inferred": false,
      "cross_contact_assessed": false,
      "certification_assessed": false,
      "quantity_threshold_assessed": false,
      "excluded_groups": [
        "explicit terrestrial meat and poultry body ingredients"
      ],
      "seafood_egg_dairy_honey_permissions": "unresolved; not evaluated",
      "generic_meat_without_confirmed_group": "UNKNOWN"
    }
  },
  "REF2_008": {
    "optionId": "P001",
    "parameters": {
      "catalog_version": "0.1.0-proposal",
      "catalog_entry": "P001",
      "catalog_rule_pointer": "/entries/101/rule",
      "scenario": "fixed research reference ingredient-exclusion predicate; not an actual user profile",
      "clinical_safety_assessed": false,
      "clinical_safety_result": "UNKNOWN",
      "protein_presence_or_dose_inferred": false,
      "cross_contact_assessed": false,
      "certification_assessed": false,
      "quantity_threshold_assessed": false,
      "excluded_groups": [
        "porcine meat, fat, skin and intestine casing"
      ],
      "other_origin_derivatives": "not inferred",
      "halal_claim": false
    }
  },
  "REF2_009": {
    "optionId": "P002",
    "parameters": {
      "catalog_version": "0.1.0-proposal",
      "catalog_entry": "P002",
      "catalog_rule_pointer": "/entries/102/rule",
      "scenario": "fixed research reference ingredient-exclusion predicate; not an actual user profile",
      "clinical_safety_assessed": false,
      "clinical_safety_result": "UNKNOWN",
      "protein_presence_or_dose_inferred": false,
      "cross_contact_assessed": false,
      "certification_assessed": false,
      "quantity_threshold_assessed": false,
      "excluded_groups": [
        "bovine meat and bones"
      ],
      "milk": "outside this body-derived exclusion; not inferred from beef avoidance"
    }
  },
  "REF2_010": {
    "optionId": "P003",
    "parameters": {
      "catalog_version": "0.1.0-proposal",
      "catalog_entry": "P003",
      "catalog_rule_pointer": "/entries/103/rule",
      "scenario": "fixed research reference ingredient-exclusion predicate; not an actual user profile",
      "clinical_safety_assessed": false,
      "clinical_safety_result": "UNKNOWN",
      "protein_presence_or_dose_inferred": false,
      "cross_contact_assessed": false,
      "certification_assessed": false,
      "quantity_threshold_assessed": false,
      "excluded_groups": [
        "finfish",
        "crustaceans",
        "molluscs"
      ],
      "seaweed": "outside exclusion",
      "generic_seafood_or_shellfish_without_group": "UNKNOWN",
      "allergy_claim": false
    }
  },
  "REF2_019": {
    "optionId": "P008",
    "parameters": {
      "profile_id": "EW2_REF_P008_01",
      "is_user_profile": false,
      "catalog_option_id": "P008",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_species": [
        "onion",
        "garlic"
      ],
      "forms": "explicit whole/chopped/cooked ingredient; oil and unnamed composite ingredient not evaluated",
      "other_alliums": "not_evaluated",
      "FODMAP_or_religious_equivalence": "not_assumed"
    }
  },
  "REF2_021": {
    "optionId": "E001",
    "parameters": {
      "profile_id": "EW2_REF_E001_01",
      "is_user_profile": false,
      "catalog_option_id": "E001",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_origins": [
        "animal bodies",
        "eggs",
        "dairy",
        "honey"
      ],
      "processed_aids": "unknown"
    }
  },
  "REF2_022": {
    "optionId": "E002",
    "parameters": {
      "profile_id": "EW2_REF_E002_01",
      "is_user_profile": false,
      "catalog_option_id": "E002",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_origins": [
        "animal bodies and slaughter-derived ingredients"
      ],
      "egg_allowed": true,
      "dairy_allowed": true,
      "bee_products": "not_evaluated",
      "animal_rennet": "not_evaluated"
    }
  },
  "REF2_023": {
    "optionId": "E003",
    "parameters": {
      "profile_id": "EW2_REF_E003_01",
      "is_user_profile": false,
      "catalog_option_id": "E003",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_origins": [
        "animal bodies and slaughter-derived ingredients",
        "avian eggs"
      ],
      "dairy_allowed": true,
      "bee_products": "not_evaluated",
      "animal_rennet": "not_evaluated"
    }
  },
  "REF2_024": {
    "optionId": "E004",
    "parameters": {
      "profile_id": "EW2_REF_E004_01",
      "is_user_profile": false,
      "catalog_option_id": "E004",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_origins": [
        "animal bodies and slaughter-derived ingredients",
        "dairy"
      ],
      "egg_allowed": true,
      "bee_products": "not_evaluated"
    }
  },
  "REF2_025": {
    "optionId": "E005",
    "parameters": {
      "profile_id": "EW2_REF_E005_01",
      "is_user_profile": false,
      "catalog_option_id": "E005",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "fish_allowed": true,
      "crustaceans_allowed": true,
      "molluscs_allowed": true,
      "egg_allowed": true,
      "dairy_allowed": true,
      "honey_allowed": true,
      "excluded_origins": [
        "land mammals and poultry"
      ],
      "unidentified_meat_or_seafood": "not_evaluated"
    }
  },
  "REF2_027": {
    "optionId": "P001",
    "parameters": {
      "profile_id": "EW2_REF_P001_01",
      "is_user_profile": false,
      "catalog_option_id": "P001",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_target": "explicit pork flesh",
      "broth_fat_gelatin_processing_aids": "not_evaluated",
      "halal_status": "UNKNOWN"
    }
  },
  "REF2_028": {
    "optionId": "P002",
    "parameters": {
      "profile_id": "EW2_REF_P002_01",
      "is_user_profile": false,
      "catalog_option_id": "P002",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_target": [
        "beef and veal flesh",
        "beef stock"
      ],
      "milk_allowed": true,
      "unspecified_animal_gelatin_or_fat": "not_evaluated"
    }
  },
  "REF2_031": {
    "optionId": "P003",
    "parameters": {
      "profile_id": "EW2_REF_P003_01",
      "is_user_profile": false,
      "catalog_option_id": "P003",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_groups": [
        "all fish",
        "all crustaceans",
        "all molluscs"
      ],
      "seaweed": "not_excluded",
      "generic_seafood": "UNKNOWN",
      "allergy_conditions": "independent"
    }
  },
  "REF2_039": {
    "optionId": "E001",
    "parameters": {
      "exclude": "all animal body and animal-derived ingredients",
      "profile_kind": "fixed_research_reference_not_user_setting",
      "predicate": "explicit named core ingredient inclusion only",
      "clinical_safety": "NOT_EVALUATED",
      "cross_contact": "UNKNOWN",
      "restaurant_recipe": "UNKNOWN",
      "profile_id": "AO2_E001_DIRECT_INGREDIENT_REFERENCE_V1"
    }
  },
  "REF2_040": {
    "optionId": "E002",
    "parameters": {
      "exclude": "animal body and slaughter-derived ingredients",
      "egg": "allowed",
      "milk": "allowed",
      "honey": "allowed; other bee ingredients not evaluated",
      "profile_kind": "fixed_research_reference_not_user_setting",
      "predicate": "explicit named core ingredient inclusion only",
      "clinical_safety": "NOT_EVALUATED",
      "cross_contact": "UNKNOWN",
      "restaurant_recipe": "UNKNOWN",
      "profile_id": "AO2_E002_DIRECT_INGREDIENT_REFERENCE_V1"
    }
  },
  "REF2_041": {
    "optionId": "E003",
    "parameters": {
      "exclude": "animal body, slaughter-derived ingredients and bird eggs",
      "milk": "allowed",
      "honey": "allowed; other bee ingredients not evaluated",
      "profile_kind": "fixed_research_reference_not_user_setting",
      "predicate": "explicit named core ingredient inclusion only",
      "clinical_safety": "NOT_EVALUATED",
      "cross_contact": "UNKNOWN",
      "restaurant_recipe": "UNKNOWN",
      "profile_id": "AO2_E003_DIRECT_INGREDIENT_REFERENCE_V1"
    }
  },
  "REF2_042": {
    "optionId": "E004",
    "parameters": {
      "exclude": "animal body, slaughter-derived ingredients and mammalian dairy",
      "egg": "allowed",
      "honey": "allowed; other bee ingredients not evaluated",
      "profile_kind": "fixed_research_reference_not_user_setting",
      "predicate": "explicit named core ingredient inclusion only",
      "clinical_safety": "NOT_EVALUATED",
      "cross_contact": "UNKNOWN",
      "restaurant_recipe": "UNKNOWN",
      "profile_id": "AO2_E004_DIRECT_INGREDIENT_REFERENCE_V1"
    }
  },
  "REF2_043": {
    "optionId": "E005",
    "parameters": {
      "exclude": "terrestrial mammal and bird body ingredients",
      "fish": "allowed",
      "crustaceans": "allowed",
      "molluscs": "allowed",
      "egg": "allowed",
      "milk": "allowed",
      "honey": "allowed",
      "profile_kind": "fixed_research_reference_not_user_setting",
      "predicate": "explicit named core ingredient inclusion only",
      "clinical_safety": "NOT_EVALUATED",
      "cross_contact": "UNKNOWN",
      "restaurant_recipe": "UNKNOWN",
      "profile_id": "AO2_E005_DIRECT_INGREDIENT_REFERENCE_V1"
    }
  },
  "REF2_044": {
    "optionId": "P008",
    "parameters": {
      "exclude_species": [
        "garlic",
        "onion",
        "scallion",
        "leek",
        "shallot",
        "chive"
      ],
      "parts_and_forms": "all directly named parts, raw or cooked",
      "flavoured_oil_and_extracts": "not evaluated",
      "religious_or_FODMAP_equivalence": "not inferred",
      "profile_kind": "fixed_research_reference_not_user_setting",
      "predicate": "explicit named core ingredient inclusion only",
      "clinical_safety": "NOT_EVALUATED",
      "cross_contact": "UNKNOWN",
      "restaurant_recipe": "UNKNOWN",
      "profile_id": "AO2_P008_DIRECT_INGREDIENT_REFERENCE_V1"
    }
  },
  "REF2_049": {
    "optionId": "P002",
    "parameters": {
      "exclude": "explicit cattle body ingredients including meat, offal, bones and fat",
      "milk": "outside exclusion predicate",
      "gelatin_and_processing_aids": "origin unknown unless stated",
      "profile_kind": "fixed_research_reference_not_user_setting",
      "predicate": "explicit named core ingredient inclusion only",
      "clinical_safety": "NOT_EVALUATED",
      "cross_contact": "UNKNOWN",
      "restaurant_recipe": "UNKNOWN",
      "profile_id": "AO2_P002_DIRECT_INGREDIENT_REFERENCE_V1"
    }
  },
  "REF2_052": {
    "optionId": "P003",
    "parameters": {
      "exclude_groups": [
        "fish",
        "crustaceans",
        "molluscs"
      ],
      "include_derivatives": "only directly named animal ingredients; compound sauces/broths unknown",
      "seaweed": "outside exclusion predicate",
      "profile_kind": "fixed_research_reference_not_user_setting",
      "predicate": "explicit named core ingredient inclusion only",
      "clinical_safety": "NOT_EVALUATED",
      "cross_contact": "UNKNOWN",
      "restaurant_recipe": "UNKNOWN",
      "profile_id": "AO2_P003_DIRECT_INGREDIENT_REFERENCE_V1"
    }
  },
  "REF2_055": {
    "optionId": "P001",
    "parameters": {
      "exclude": "explicit pig body ingredients including meat, offal, bones and fat",
      "gelatin_and_processing_aids": "origin unknown unless stated",
      "religious_certification": "not evaluated",
      "profile_kind": "fixed_research_reference_not_user_setting",
      "predicate": "explicit named core ingredient inclusion only",
      "clinical_safety": "NOT_EVALUATED",
      "cross_contact": "UNKNOWN",
      "restaurant_recipe": "UNKNOWN",
      "profile_id": "AO2_P001_DIRECT_INGREDIENT_REFERENCE_V1"
    }
  },
  "REF3_003": {
    "optionId": "E001",
    "parameters": {
      "profile_id": "AS3_REF_E001_01",
      "catalog_option_id": "E001",
      "is_user_profile": false,
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_origins": [
        "animal bodies",
        "avian eggs",
        "animal milk",
        "honey"
      ],
      "processing_aids": "UNKNOWN"
    }
  },
  "REF3_004": {
    "optionId": "P008",
    "parameters": {
      "profile_id": "AS3_REF_P008_01",
      "catalog_option_id": "P008",
      "is_user_profile": false,
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_species": [
        "garlic",
        "onion",
        "shallot",
        "scallion",
        "spring onion",
        "green onion"
      ],
      "forms": "explicit named ingredients; unnamed compound internals not inferred",
      "FODMAP_or_religious_equivalence": "not_assumed"
    }
  },
  "REF3_010": {
    "optionId": "E002",
    "parameters": {
      "profile_id": "AS3_REF_E002_01",
      "catalog_option_id": "E002",
      "is_user_profile": false,
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_origins": [
        "animal bodies and slaughter-derived ingredients"
      ],
      "eggs_allowed": true,
      "dairy_allowed": true
    }
  },
  "REF3_011": {
    "optionId": "E003",
    "parameters": {
      "profile_id": "AS3_REF_E003_01",
      "catalog_option_id": "E003",
      "is_user_profile": false,
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_origins": [
        "animal bodies and slaughter-derived ingredients",
        "avian eggs"
      ],
      "dairy_allowed": true
    }
  },
  "REF3_012": {
    "optionId": "E004",
    "parameters": {
      "profile_id": "AS3_REF_E004_01",
      "catalog_option_id": "E004",
      "is_user_profile": false,
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_origins": [
        "animal bodies and slaughter-derived ingredients",
        "animal milk"
      ],
      "eggs_allowed": true
    }
  },
  "REF3_013": {
    "optionId": "P003",
    "parameters": {
      "profile_id": "AS3_REF_P003_01",
      "catalog_option_id": "P003",
      "is_user_profile": false,
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_groups": [
        "all fish",
        "all crustaceans",
        "all molluscs"
      ],
      "seaweed": "not_excluded",
      "allergy_status": "independent"
    }
  },
  "REF3_014": {
    "optionId": "E005",
    "parameters": {
      "profile_id": "AS3_REF_E005_01",
      "catalog_option_id": "E005",
      "is_user_profile": false,
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_origins": [
        "land mammals",
        "poultry"
      ],
      "fish_crustaceans_molluscs_allowed": true,
      "eggs_allowed": true,
      "dairy_allowed": true,
      "honey_allowed": true,
      "unidentified_meat": "UNKNOWN"
    }
  },
  "REF3_015": {
    "optionId": "P002",
    "parameters": {
      "profile_id": "AS3_REF_P002_01",
      "catalog_option_id": "P002",
      "is_user_profile": false,
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_targets": [
        "beef",
        "beef stock",
        "oxtail"
      ],
      "milk": "not_excluded",
      "unknown_animal_derivatives": "UNKNOWN"
    }
  },
  "REF3_019": {
    "optionId": "P001",
    "parameters": {
      "profile_id": "AS3_REF_P001_01",
      "catalog_option_id": "P001",
      "is_user_profile": false,
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_targets": [
        "explicit pork flesh",
        "explicit pork fat",
        "explicit pork blood",
        "pork sausage"
      ],
      "unknown_animal_derivatives": "UNKNOWN",
      "halal_status": "UNKNOWN"
    }
  },
  "REF3_027": {
    "optionId": "E001",
    "parameters": {
      "profile_id": "EW3_REF_E001_01",
      "is_user_profile": false,
      "catalog_option_id": "E001",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_origins": [
        "explicit animal body or slaughter ingredient",
        "explicit avian egg",
        "explicit animal milk",
        "honey"
      ],
      "unresolved_composite_origins": "UNKNOWN",
      "processing_aids": "UNKNOWN"
    }
  },
  "REF3_028": {
    "optionId": "E002",
    "parameters": {
      "profile_id": "EW3_REF_E002_01",
      "is_user_profile": false,
      "catalog_option_id": "E002",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_origins": [
        "explicit animal body or slaughter ingredient"
      ],
      "egg_allowed": true,
      "dairy_allowed": true,
      "honey_allowed": true,
      "rennet": "UNKNOWN"
    }
  },
  "REF3_029": {
    "optionId": "E003",
    "parameters": {
      "profile_id": "EW3_REF_E003_01",
      "is_user_profile": false,
      "catalog_option_id": "E003",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_origins": [
        "explicit animal body or slaughter ingredient",
        "explicit avian egg"
      ],
      "dairy_allowed": true,
      "honey_allowed": true,
      "rennet": "UNKNOWN"
    }
  },
  "REF3_030": {
    "optionId": "E004",
    "parameters": {
      "profile_id": "EW3_REF_E004_01",
      "is_user_profile": false,
      "catalog_option_id": "E004",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_origins": [
        "explicit animal body or slaughter ingredient",
        "explicit animal milk"
      ],
      "egg_allowed": true,
      "honey_allowed": true,
      "unresolved_dairy_origins": "UNKNOWN"
    }
  },
  "REF3_031": {
    "optionId": "P003",
    "parameters": {
      "profile_id": "EW3_REF_P003_01",
      "is_user_profile": false,
      "catalog_option_id": "P003",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_groups": [
        "all explicitly named fish",
        "all explicitly named crustaceans",
        "all explicitly named molluscs"
      ],
      "generic_seafood_or_shellfish": "UNKNOWN",
      "seaweed": "not excluded"
    }
  },
  "REF3_032": {
    "optionId": "P008",
    "parameters": {
      "profile_id": "EW3_REF_P008_01",
      "is_user_profile": false,
      "catalog_option_id": "P008",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_species": [
        "onion",
        "garlic",
        "leek",
        "shallot",
        "chive",
        "scallion"
      ],
      "forms": "explicit named culinary ingredient, all named parts; unidentified composite and flavour oil not evaluated",
      "FODMAP_or_religious_equivalence": "not assumed"
    }
  },
  "REF3_037": {
    "optionId": "E005",
    "parameters": {
      "profile_id": "EW3_REF_E005_01",
      "is_user_profile": false,
      "catalog_option_id": "E005",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_origins": [
        "explicit land mammal or poultry ingredients"
      ],
      "fish_allowed": true,
      "crustaceans_allowed": true,
      "molluscs_allowed": true,
      "egg_allowed": true,
      "dairy_allowed": true,
      "honey_allowed": true,
      "unidentified_meat": "UNKNOWN"
    }
  },
  "REF3_038": {
    "optionId": "P001",
    "parameters": {
      "profile_id": "EW3_REF_P001_01",
      "is_user_profile": false,
      "catalog_option_id": "P001",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_targets": [
        "explicit pork flesh including ribs",
        "explicit pork stock",
        "explicit pig blood",
        "explicit pork offal",
        "explicit pig intestine",
        "explicit pig fat",
        "explicit pork lard"
      ],
      "unnamed_bacon_ham_lard_origin": "UNKNOWN",
      "halal_status": "UNKNOWN"
    }
  },
  "REF3_045": {
    "optionId": "P002",
    "parameters": {
      "profile_id": "EW3_REF_P002_01",
      "is_user_profile": false,
      "catalog_option_id": "P002",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_targets": [
        "explicit beef",
        "explicit veal",
        "explicit beef tripe"
      ],
      "milk_allowed": true,
      "unnamed_animal_origin": "UNKNOWN"
    }
  },
  "REF3_049": {
    "optionId": "E001",
    "parameters": {
      "profile_id": "AO3_REF_E001_01",
      "is_user_profile": false,
      "catalog_option_id": "E001",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_origins": [
        "animal bodies",
        "eggs",
        "dairy",
        "honey"
      ],
      "processed_aids": "unknown"
    }
  },
  "REF3_050": {
    "optionId": "E002",
    "parameters": {
      "profile_id": "AO3_REF_E002_01",
      "is_user_profile": false,
      "catalog_option_id": "E002",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_origins": [
        "animal bodies and slaughter-derived ingredients"
      ],
      "egg_allowed": true,
      "dairy_allowed": true,
      "bee_products": "not_evaluated",
      "animal_rennet": "not_evaluated"
    }
  },
  "REF3_051": {
    "optionId": "E003",
    "parameters": {
      "profile_id": "AO3_REF_E003_01",
      "is_user_profile": false,
      "catalog_option_id": "E003",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_origins": [
        "animal bodies and slaughter-derived ingredients",
        "avian eggs"
      ],
      "dairy_allowed": true,
      "bee_products": "not_evaluated",
      "animal_rennet": "not_evaluated"
    }
  },
  "REF3_052": {
    "optionId": "E004",
    "parameters": {
      "profile_id": "AO3_REF_E004_01",
      "is_user_profile": false,
      "catalog_option_id": "E004",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_origins": [
        "animal bodies and slaughter-derived ingredients",
        "dairy"
      ],
      "egg_allowed": true,
      "bee_products": "not_evaluated"
    }
  },
  "REF3_053": {
    "optionId": "E005",
    "parameters": {
      "profile_id": "AO3_REF_E005_01",
      "is_user_profile": false,
      "catalog_option_id": "E005",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "fish_allowed": true,
      "crustaceans_allowed": true,
      "molluscs_allowed": true,
      "egg_allowed": true,
      "dairy_allowed": true,
      "honey_allowed": true,
      "excluded_origins": [
        "land mammals and poultry"
      ],
      "unidentified_meat_or_seafood": "not_evaluated"
    }
  },
  "REF3_054": {
    "optionId": "P008",
    "parameters": {
      "profile_id": "AO3_REF_P008_01",
      "is_user_profile": false,
      "catalog_option_id": "P008",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_species": [
        "onion",
        "garlic"
      ],
      "forms": "explicit whole/chopped/cooked ingredient; oil and unnamed composite ingredient not evaluated",
      "other_alliums": "not_evaluated",
      "FODMAP_or_religious_equivalence": "not_assumed"
    }
  },
  "REF3_058": {
    "optionId": "P002",
    "parameters": {
      "profile_id": "AO3_REF_P002_01",
      "is_user_profile": false,
      "catalog_option_id": "P002",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_target": [
        "beef and veal flesh",
        "explicit cattle offal, skin and trotters",
        "beef stock"
      ],
      "milk_allowed": true,
      "unspecified_animal_gelatin_or_fat": "not_evaluated"
    }
  },
  "REF3_064": {
    "optionId": "P003",
    "parameters": {
      "profile_id": "AO3_REF_P003_01",
      "is_user_profile": false,
      "catalog_option_id": "P003",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_groups": [
        "all fish",
        "all crustaceans",
        "all molluscs"
      ],
      "seaweed": "not_excluded",
      "generic_seafood": "UNKNOWN",
      "allergy_conditions": "independent"
    }
  },
  "REF3_067": {
    "optionId": "P001",
    "parameters": {
      "profile_id": "AO3_REF_P001_01",
      "is_user_profile": false,
      "catalog_option_id": "P001",
      "evaluation_mode": "explicit ingredient avoidance predicate only",
      "clinical_suitability": "UNKNOWN",
      "cross_contact": "UNKNOWN",
      "quantity_and_tolerance": "UNKNOWN",
      "excluded_target": [
        "explicit pork flesh",
        "explicit pig skin and pork fat"
      ],
      "unspecified_fat_broth_gelatin": "not_evaluated",
      "halal_status": "UNKNOWN"
    }
  }
};

// These eating patterns need an explicit rule for this meal.
export const MEAL_PATTERN_RULES = Object.freeze({
  E006: ['E001','E002','E003','E004','E005','P001','P002','P003'],
  E007: ['E001','E002','E003','E004','E005','P001','P002','P003'],
  E008: ['E001','E002','E003','E004','E005'],
});

export function mealRuleFor(pattern, choices) {
  const rule = choices?.[pattern];
  return Object.hasOwn(MEAL_PATTERN_RULES, pattern) && MEAL_PATTERN_RULES[pattern].includes(rule) ? rule : null;
}

const UNSUPPORTED_POLICY = Object.freeze({
  selectionScopeKo: '개인 기준·세부 범위 또는 완전한 근거가 아직 없어 자동 판정을 지원하지 않습니다. 선택한 조건은 미확인으로 남습니다.',
  selectionScopeEn: 'Personal parameters or complete evidence are unavailable. Automatic assessment is unsupported and this selected requirement remains unknown.',
  screeningSupported: false,
  positiveSuitabilitySupported: false,
  referenceProfiles: Object.freeze([]),
});

export function getOptionPolicy(optionId) {
  return Object.hasOwn(OPTION_POLICY, optionId) ? OPTION_POLICY[optionId] : UNSUPPORTED_POLICY;
}

export function stableStringify(value) {
  if (Array.isArray(value)) return '[' + value.map(stableStringify).join(',') + ']';
  if (value && typeof value === 'object') return '{' + Object.keys(value).sort().map(key => JSON.stringify(key) + ':' + stableStringify(value[key])).join(',') + '}';
  return JSON.stringify(value);
}

export function profileMatchesPolicy(profile, optionId) {
  if (!profile || !Object.hasOwn(REVIEWED_PROFILES, profile.id)) return false;
  const expected = REVIEWED_PROFILES[profile.id];
  return profile.optionId === optionId && expected.optionId === optionId &&
    getOptionPolicy(optionId).referenceProfiles.includes(profile.id) &&
    stableStringify(profile.parameters) === stableStringify(expected.parameters);
}
