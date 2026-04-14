BARVARAVI.IT - PACCHETTO SITO PRONTO PER VERCEL

1) APRI VERCEL
- Crea un account oppure accedi.
- Clicca Add New Project.
- Se vuoi il modo più semplice, usa Import -> Upload e carica questa cartella zippata scompattata.

2) BUILD SU VERCEL
- Framework: Vite
- Build command: npm run build
- Output directory: dist
Se Vercel non li compila da solo, li riconosce in automatico leggendo package.json.

3) DOMINIO ARUBA
Dopo il deploy:
- apri il progetto su Vercel
- vai su Settings -> Domains
- aggiungi:
  - barvaravi.it
  - www.barvaravi.it

Vercel ti mostrerà i DNS da copiare su Aruba.
NON inventare i record: copia esattamente quelli mostrati da Vercel.

4) SU ARUBA
- apri Gestione DNS / Gestione record DNS del dominio
- inserisci i record richiesti da Vercel
- salva
- aspetta la propagazione

5) GOOGLE BUSINESS
Quando https://barvaravi.it si apre correttamente:
- apri il Profilo dell'attività
- Modifica profilo
- Contatti
- Sito web
- incolla https://barvaravi.it
- salva

6) FOTO VERE
Nel progetto ho lasciato placeholder testuali dove mettere le foto vere del locale.
Appena vuoi, si sostituiscono facilmente dentro src/App.tsx.
