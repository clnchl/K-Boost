/// Libellés français pour les valeurs enum renvoyées par l'API.
String grammaticalTypeLabel(String grammaticalType) {
  return switch (grammaticalType) {
    'noun' => 'Nom',
    'verb' => 'Verbe',
    'adjective' => 'Adjectif',
    'adverb' => 'Adverbe',
    'pronoun' => 'Pronom',
    'particle' => 'Particule',
    'expression' => 'Expression',
    'interrogative' => 'Mot interrogatif',
    _ => grammaticalType,
  };
}
