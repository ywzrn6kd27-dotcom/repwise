import Dexie, { type Table } from 'dexie';
export type Exercise={id?:number;name:string;category:string;muscles:string;equipment:string;difficulty:string;description:string;instructions:string;notes:string;favorite:boolean;mediaUrl?:string;kind:'strength'|'mobility'};
export type Routine={id?:number;name:string;category:string;kind:'strength'|'mobility';items:string[];notes:string;favorite:boolean};
export type Entry={name:string;sets:number;reps:number;weight:number;done:boolean;notes?:string;kind?:string};
export type Session={id?:number;date:string;name:string;kind:'strength'|'mobility';duration:number;entries:Entry[];notes:string;volume:number};
class KinetraDB extends Dexie { exercises!:Table<Exercise,number>; routines!:Table<Routine,number>; sessions!:Table<Session,number>; constructor(){super('kinetra-local');this.version(1).stores({exercises:'++id,name,category,kind,favorite',routines:'++id,name,kind,favorite',sessions:'++id,date,kind,name'});} }
export const db=new KinetraDB();
export const starterExercises:Exercise[]=[
{name:'Barbell Bench Press',category:'Chest',muscles:'Chest · Triceps · Front delts',equipment:'Barbell',difficulty:'Intermediate',description:'Horizontal press for upper-body strength.',instructions:'Set shoulder blades; lower with control; press smoothly.',notes:'',favorite:true,kind:'strength'},
{name:'Lat Pulldown',category:'Back',muscles:'Lats · Biceps',equipment:'Cable',difficulty:'Beginner',description:'Vertical pulling movement.',instructions:'Drive elbows down; avoid swinging.',notes:'',favorite:false,kind:'strength'},
{name:'Goblet Squat',category:'Quads',muscles:'Quads · Glutes · Core',equipment:'Dumbbell',difficulty:'Beginner',description:'Squat pattern with a front-loaded weight.',instructions:'Brace; sit between hips; keep whole foot grounded.',notes:'',favorite:false,kind:'strength'},
{name:'Romanian Deadlift',category:'Hamstrings',muscles:'Hamstrings · Glutes · Back',equipment:'Barbell',difficulty:'Intermediate',description:'Hip hinge emphasizing posterior chain.',instructions:'Soft knees; push hips back; keep load close.',notes:'',favorite:false,kind:'strength'},
{name:'Overhead Press',category:'Shoulders',muscles:'Shoulders · Triceps',equipment:'Barbell',difficulty:'Intermediate',description:'Vertical pressing strength movement.',instructions:'Brace ribs down; press overhead without leaning back.',notes:'',favorite:false,kind:'strength'},
{name:'90/90 Hip Switch',category:'Hip Mobility',muscles:'Hips · Glutes · Rotators',equipment:'Bodyweight',difficulty:'Beginner',description:'Controlled hip internal and external rotation.',instructions:'Sit tall; rotate knees side to side without forcing range.',notes:'',favorite:true,kind:'mobility'},
{name:'World’s Greatest Stretch',category:'Dynamic Stretch',muscles:'Hip flexors · Hamstrings · Thoracic spine',equipment:'Bodyweight',difficulty:'Beginner',description:'Dynamic full-body mobility sequence.',instructions:'Step into a lunge, rotate gently, then extend the front leg.',notes:'',favorite:false,kind:'mobility'},
{name:'Cat-Cow',category:'Spinal Mobility',muscles:'Spine · Core',equipment:'Mat',difficulty:'Beginner',description:'Gentle spinal flexion and extension.',instructions:'Move slowly with your breath; avoid forcing end range.',notes:'',favorite:false,kind:'mobility'},
{name:'Glute Bridge',category:'Pilates',muscles:'Glutes · Core · Hamstrings',equipment:'Mat',difficulty:'Beginner',description:'Pilates-inspired hip extension exercise.',instructions:'Exhale as hips lift; keep ribs relaxed.',notes:'',favorite:false,kind:'mobility'}
];
