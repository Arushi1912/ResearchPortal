// import { Injectable } from '@angular/core';
// import { AngularFireDatabase } from 'angularfire2/database';
// import { AngularFireAuth  } from 'angularfire2/auth';;
// import { first } from 'rxjs/operators';
// import * as faker from 'faker';
// import * as moment from 'moment';


// const MIN_REG_NO = 100000000;
// const MAX_REG_NO = 1000000000;
// const MAX_YEAR = 5;
// const MIN_YEAR = 1;
// const MAX_BRANCHES = 5;
// const MIN_BRANCHES = 1;
// const MIN_DURATION = 1;
// const MAX_DURATION = 13;
// const MIN_POSITIONS = 1;
// const MAX_POSITIONS = 50;
// const MIN_PREREQS = 1;
// const MAX_PREREQS = 5;
// const MIN_PARAGRAPHS = 3;
// const MAX_PARAGRAPHS = 10;

// @Injectable({
//   providedIn: 'root'
// })
// export class FakeDataGeneratorService {
//   poorSemaphore: boolean = false;

//   constructor(private afAuth: AngularFireAuth, private db: AngularFireDatabase) { }

//   populate(n: number) {
//     const branches = Array(n).fill(0).map(_ => [faker.hacker.abbreviation(), faker.hacker.noun()]);
//     branches.forEach(branch => this.db.object(`branches/${branch[0]}`).update({name: branch[1]}));
//     const studentUIDs: string[] = [];
//     const teacherUIDs: string[] = [];
//     for (let i = 0; i < n * 2; i++) {
//       this.afAuth.auth.createUserWithEmailAndPassword(faker.internet.email(), '123456').then(userCredential => {
//         const user = userCredential.user!;
//         user.updateProfile({
//           displayName: faker.name.findName(),
//           photoURL: faker.image.imageUrl()
//         });
//         if (i < n) {
//           this.db.object(`users/${user.uid}`).update({
//             branch: branches[randInt(0, branches.length)][0],
//             regno: randInt(MIN_REG_NO, MAX_REG_NO),
//             year_of_study: randInt(MIN_YEAR, MAX_YEAR),
//             isStudent: true
//           });
//           studentUIDs.push(user.uid);
//         } else {
//           this.db.object(`users/${user.uid}`).update({
//             isStudent: false
//           }).then(_ => {
//             if (i === 2 * n - 1) {
//               nextStep();
//             }
//           });
//           teacherUIDs.push(user.uid);
//         }
//       });
//     }

//     const nextStep = () => {
//       for (let i = 0; i < 10 * n; ++i) {
//         const offerBranches = Array(randInt(MIN_BRANCHES, MAX_BRANCHES)).fill(null)
//         	.map(_ => branches[randInt(0, branches.length)][0]);
//         const prereqs = Array(randInt(MIN_PREREQS, MAX_PREREQS)).fill(null).map(_ => faker.hacker.verb());
//         const tUID = teacherUIDs[randInt(0, teacherUIDs.length)]
//         const students = studentUIDs.filter(x => Math.random() > 0.1);

//         this.db.list('offers').push({
//           branch: offerBranches.reduce((o, key) => ({...o, [key as string]: true}), {}),
//           desc: faker.lorem.paragraphs(randInt(MIN_PARAGRAPHS, MAX_PARAGRAPHS)),
//           duration: randInt(MIN_DURATION, MAX_DURATION),
//           pdf: faker.internet.url(),
//           positions: randInt(MIN_POSITIONS, MAX_POSITIONS),
//           prerequisites: prereqs.reduce((o, key) => ({...o, [key as string]: true}), {}),
//           status: {
//             active: true, 
//             date: faker.date.future(), 
//             student: students.reduce((o, key) => ({...o, [key as string]: true}), {})
//           },
//           teacherUID: tUID,
//           title: faker.commerce.productName()
//         }).then(oUID => {
//           offerBranches.forEach(bUID => {
//             const offerRef = this.db.object(`branches/${bUID}/offers`)
//             offerRef.valueChanges().pipe(first(null, {})).subscribe(data => offerRef.update({...data, [oUID.key as string]: true}));
//             const teacherRef = this.db.object(`branches/${bUID}/teachers`);
//             teacherRef.valueChanges().pipe(first(null, {})).subscribe(data => {
//               if (!(data || {}).hasOwnProperty(tUID || 'FATAL_ERROR_IN_UPLOAD_OFFER')) {
//                 teacherRef.update({...data, [tUID as string]: true});
//               }
//             });
//           });
//           [...students, tUID].forEach(uid => {
//             const ref = this.db.object(`users/${uid}/my_offers`);
//             ref.valueChanges().pipe(first(null, {})).subscribe(data => ref.update({...data, [uid as string]: true}));
//           });
//         });
//       }
//     }
//     console.log('Done');
//   }

//   populate2() {
//     this.afAuth.auth.signInWithEmailAndPassword('mitstudent@gmail.com', '123456').then(studentCredential! => 
//       studentCredential.user.updateProfile({
//           displayName: faker.name.findName(),
//           photoURL: faker.image.imageUrl()
//         }));
//   }
// }

// function randInt(min: number, max: number) {
//   min = Math.round(min);
//   max = Math.round(max);
//   return Math.floor(Math.random() * (max - min)) + min;
// }
