// Raspored počinje od ponedeljka. Vrednosti: day1, day2, rest ili null (bez rasporeda).
// Raspored sačuvan u aplikaciji ima prednost nad ovim podrazumevanim vrednostima.
const exerciseConfig = {
  weeklySchedule: [null, null, null, null, null, null, null],
  workouts: {
    day1: {
      name: 'Dan 1',
      exercises: [
        { name: '3D disanje', amount: '2 min', instructions: 'U rasteretnom položaju na podlakticama.' },
        { name: 'Otvaranje u kukovima', amount: '10 puta svaka strana', instructions: 'Podigni noge pod 90 stepeni. Na izdah otvaraj jednu pa drugu nogu, pazeći na stabilnost karlice.' },
        { name: 'Mrtva buba', amount: '2 × 10 + treća serija po 8 puta svakom nogom', instructions: 'Lezi na leđa, podigni noge pod 90 stepeni i na izdah spuštaj jednu pa drugu, pazeći na rebra i karlicu. Ruke su pored tela. U trećoj seriji ruke su iznad glave, oslonjene na loptu ili teg.' },
        { name: 'Glutealni most', amount: '15 podizanja sa loptom', instructions: 'Udah gore, izdah stisni loptu, udah opusti, izdah spusti karlicu. U drugoj seriji osloni se na pete. Gore izdah, dole udah.' },
      ],
    },
    day2: {
      name: 'Dan 2',
      exercises: [
        { name: 'Bočni plank sa obe noge', amount: '2 × 8 svaka strana · izdržaj 4 sek.', instructions: '' },
        { name: 'Medved', amount: '10 ×', instructions: 'Plank na kolenima. Stisni loptu i sve vreme drži stisak dok se ljuljaš napred-nazad. Ponovi pet puta pa odmor, i tako pet ponavljanja.' },
        { name: 'Ptičar (bird dog)', amount: '10 puta svaka strana', instructions: 'U četvoronožnom položaju na izdah opruži ruku i nogu. Ne diži ih previše da ne izviješ leđa. Zatim pomeri ruku i nogu u stranu pa ih vrati.' },
        { name: 'Antirotaciona vežba', amount: '10 puta svaka strana', instructions: 'Na podlakticama, sa kolenima malo iza kukova.' },
      ],
    },
  },
  breaks: [
    { name: 'Čučanj', amount: '3 × 10', instructions: '' },
    { name: 'Hip hinge (pregib iz kukova)', amount: '2 × 15', instructions: '' },
    { name: 'Iliopsoasi sa trakom', amount: '', instructions: 'Stani u zatvorenu traku i podigni koleno do visine kuka. Ne krivi se i drži stomak aktivnim.' },
    { name: 'Gluteus medius', amount: '', instructions: '' },
  ],
};
