
// draft results table 
export function renderDraftTable(data) {
  const tableBody = $('#draftTable tbody');
  tableBody.empty();

  data.forEach(row => {
    const draftRound = parseInt(row.draft_round_2024) - 2;
    const rank = parseInt(row.rank) / 10;
    const highlight = draftRound > rank && draftRound < 99 && rank < 999 / 10;

    const roundCell = highlight
      ? `<td style="background-color: yellow;">${parseInt(row.draft_round_2024)}</td>`
      : `<td>${parseInt(row.draft_round_2024)}</td>`;

    tableBody.append(`
      <tr>
        <td>${row.team}</td>
        <td>${row.player_name}</td>
        <td>${row.eligible_positions.replace(/[\[\]']+/g, '').substring(0, 2)}</td>
        ${roundCell}
        <td>${parseInt(row.rank)}</td>
      </tr>
    `);
  });

  $('#draftTable').DataTable({
    pageLength: 25,
    lengthMenu: [25, 50, 100],
    ordering: true,
    searching: true,
    responsive: true,
    fixedHeader: {
      header: true,
      headerOffset: $('.navbar').outerHeight() // offset to stay below navbar
    },
    dom:
      "<'row mb-3'<'col-12 col-sm-6'l><'col-12 col-sm-6'f>>" + // length + search on top
      "<'row'<'col-12'tr>>" +                                  // table
      "<'row mt-3'<'col-12 col-sm-6'i><'col-12 col-sm-6'p>>"   // info + pagination
  });
}