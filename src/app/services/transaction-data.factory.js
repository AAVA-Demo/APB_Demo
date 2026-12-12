(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',TransactionDataFactory);
TransactionDataFactory.$inject=['$http','$q'];
function TransactionDataFactory($http,$q){
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
const mockTransactions=generateMockTransactions();
return{fetchTransactions:fetchTransactions,fetchMonthlyTransactions:fetchMonthlyTransactions};
function fetchTransactions(userId){
const deferred=$q.defer();
setTimeout(()=>{
deferred.resolve(mockTransactions.filter(t=>t.userId===userId));
},150);
return deferred.promise;
}
function fetchMonthlyTransactions(userId){
const deferred=$q.defer();
const currentMonth=moment().format('YYYY-MM');
const monthlyTxns=mockTransactions.filter(t=>t.userId===userId&&moment(t.date).format('YYYY-MM')===currentMonth);
const totalSpend=monthlyTxns.reduce((sum,t)=>sum+t.amount,0);
const result={currentMonthSpend:totalSpend,transactionCount:monthlyTxns.length,periodStart:moment().startOf('month').toDate(),periodEnd:moment().endOf('month').toDate()};
setTimeout(()=>deferred.resolve(result),100);
return deferred.promise;
}
function generateMockTransactions(){
const txns=[];
const cardIds=['card001','card002','card003'];
for(let i=0;i<12;i++){
const month=moment().subtract(i,'months');
for(let j=0;j<15;j++){
const cat=categories[Math.floor(Math.random()*categories.length)];
txns.push({transactionId:`txn${i}_${j}`,userId:'user123',cardId:cardIds[Math.floor(Math.random()*cardIds.length)],amount:Math.floor(Math.random()*5000)+500,category:cat,date:month.clone().add(Math.floor(Math.random()*28),'days').toDate(),description:`${cat} purchase`,merchantName:`Merchant ${j}`});
}
}
return txns;
}
}
})();