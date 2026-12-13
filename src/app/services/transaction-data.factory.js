(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$q','AuthService',function($q,AuthService){
const mockTransactions=[
{transactionId:'txn_001',cardId:'card_001',amount:1200,category:'Food & Dining',merchantName:'Restaurant ABC',transactionDate:new Date('2024-01-15'),description:'Dinner'},
{transactionId:'txn_002',cardId:'card_001',amount:3000,category:'Shopping',merchantName:'Mall XYZ',transactionDate:new Date('2024-01-20'),description:'Clothing'},
{transactionId:'txn_003',cardId:'card_002',amount:500,category:'Fuel',merchantName:'Gas Station',transactionDate:new Date('2024-01-25'),description:'Petrol'},
{transactionId:'txn_004',cardId:'card_001',amount:5000,category:'Travel',merchantName:'Airlines',transactionDate:new Date('2024-02-10'),description:'Flight'},
{transactionId:'txn_005',cardId:'card_003',amount:2000,category:'Entertainment',merchantName:'Cinema',transactionDate:new Date('2024-02-15'),description:'Movies'},
{transactionId:'txn_006',cardId:'card_002',amount:1500,category:'Utilities',merchantName:'Electric Co',transactionDate:new Date('2024-02-20'),description:'Bill'},
{transactionId:'txn_007',cardId:'card_001',amount:800,category:'Healthcare',merchantName:'Pharmacy',transactionDate:new Date('2024-03-05'),description:'Medicines'},
{transactionId:'txn_008',cardId:'card_003',amount:10000,category:'Education',merchantName:'University',transactionDate:new Date('2024-03-10'),description:'Tuition'},
{transactionId:'txn_009',cardId:'card_002',amount:600,category:'Miscellaneous',merchantName:'Store',transactionDate:new Date('2024-03-15'),description:'Others'},
{transactionId:'txn_010',cardId:'card_001',amount:1800,category:'Food & Dining',merchantName:'Cafe',transactionDate:new Date('2024-03-20'),description:'Lunch'}
];
function generateMonthlyTransactions(){
const transactions=[];
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
const cardIds=['card_001','card_002','card_003'];
for(let i=0;i<12;i++){
const month=new Date();
month.setMonth(month.getMonth()-i);
for(let j=0;j<10;j++){
const txn={transactionId:'txn_'+i+'_'+j,cardId:cardIds[Math.floor(Math.random()*cardIds.length)],amount:Math.floor(Math.random()*5000)+500,category:categories[Math.floor(Math.random()*categories.length)],merchantName:'Merchant '+j,transactionDate:new Date(month.getFullYear(),month.getMonth(),Math.floor(Math.random()*28)+1),description:'Transaction'};
transactions.push(txn);
}
}
return transactions.concat(mockTransactions);
}
function fetchTransactions(userId,months){
const allTransactions=generateMonthlyTransactions();
const cutoffDate=new Date();
cutoffDate.setMonth(cutoffDate.getMonth()-months);
const filtered=allTransactions.filter(txn=>new Date(txn.transactionDate)>=cutoffDate);
return $q.resolve(filtered);
}
return{fetchTransactions:fetchTransactions};
}]);
})();