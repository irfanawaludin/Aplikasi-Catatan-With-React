import React from 'react';
import NoteItem from './NoteItem';

function NotesList({ notes, onDelete, onArchive, keyword, dataTestId = 'notes-list' }) {
  // TODO [Basic] validasi notes agar tidak kosong.
  const hasNotes = notes.length > 0; // update dengan nilai yang sesuai

  if (!hasNotes) {
    return (
      <div className="notes-list" data-testid={dataTestId}>
        {/* TODO [Basic] tampilkan pesan kosong yang informatif ketika tidak ada catatan. */}
        <p
          className="notes-list__empty-message"
          data-testid={`${dataTestId}-empty`}
        >
          Tidak ada catatan
        </p>
      </div>
    );
  }

  const groupedNotes = notes.reduce((groups, note) => {
    const date = new Date(note.createdAt);
    const key = `${date.getFullYear()}-${date.getMonth()}`;

    if (!groups[key]) groups[key] = [];
    groups[key].push(note);

    return groups;
  }, {});

  const formatGroupHeader = (key) => {
    const [year, month] = key.split('-');
    const date = new Date(year, month);

    return date.toLocaleDateString('id-ID', {
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="notes-list" data-testid={dataTestId}>
      {/* TODO [Basic] gunakan array.map untuk merender NoteItem untuk setiap catatan. */}
      {/* TODO [Skilled] ekstrak tombol aksi menjadi komponen reusable agar dipakai NoteItem. */}
      {/* TODO [Advanced] kelompokkan catatan per bulan-tahun dan render tiap grup dalam <section className="notes-group">. */}
      {Object.entries(groupedNotes).map(([groupKey, groupnotes]) => (
        <section
          key={groupKey}
          data-testid={`${groupKey}-group`}
          className="notes-group"
        >
          <h3>{formatGroupHeader(groupKey)}</h3>

          <span data-testid={`${groupKey}-group-count`}>
            {groupnotes.length} catatan
          </span>

          {groupnotes.map((note) => (
            <NoteItem
              key={note.id}
              note={note}
              onDelete={onDelete}
              onArchive={onArchive}
              keyword={keyword}
            />
          ))}
        </section>
      ))}
    </div>
  );
}

export default NotesList;
