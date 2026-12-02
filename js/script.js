const table = document.getElementById('foodTable');
if (table) {
    if (typeof DataTable !== 'undefined') {
        new DataTable(table, { pageLength: 10, language: { search: 'Hľadať:', lengthMenu: 'Zobraziť _MENU_ záznamov', info: '_START_ až _END_ z _TOTAL_ záznamov', infoEmpty: 'Žiadne záznamy', infoFiltered: '(z celkových _MAX_)', zeroRecords: 'Nenašli sa žiadne výsledky', paginate: { first: 'Prvá', last: 'Posledná', next: 'Ďalšia', previous: 'Predchádzajúca' } } });
    } else { document.getElementById('tableStatus').textContent = 'Knižnica DataTables sa nenačítala. Skontroluj internetové pripojenie.'; }
}
const form = document.getElementById('contactForm');
if (form) {
    form.addEventListener('submit', event => {
        event.preventDefault();
        const status = document.getElementById('formStatus');
        try {
            localStorage.setItem('fitkitchen-form', JSON.stringify(Object.fromEntries(new FormData(form))));
            status.textContent = 'Formulár bol uložený v tomto prehliadači.';
            status.className = 'col-12 text-success';
        } catch (error) {
            status.textContent = 'Údaje sa nepodarilo uložiť.';
            status.className = 'col-12 text-danger';
        }
    });
    form.addEventListener('reset', () => { document.getElementById('formStatus').textContent = ''; });
}
