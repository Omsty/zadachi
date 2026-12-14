function pluralizeRecords(n) {
  const mod10 = n % 10;
  const mod100 = n % 100;

  let verb, noun;

  if (mod10 === 1 && mod100 !== 11) {
    // one
    verb = 'была найдена';
    noun = 'запись';
  } else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) {
    // few
    verb = 'были найдены';
    noun = 'записи';
  } else {
    // many
    verb = 'было найдено';
    noun = 'записей';
  }

  return `В результате выполнения запроса ${verb} ${n} ${noun}`;
}
