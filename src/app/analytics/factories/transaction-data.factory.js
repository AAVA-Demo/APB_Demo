(function(){
'use strict';
angular.module('analyticsModule').factory('TransactionDataFactory',['$http','$q','$cacheFactory','API_CONFIG',function($http,$q,$cacheFactory,API_CONFIG){
const cache=$cacheFactory('analyticsTransactionCache');
const CACHE_TTL=600000;
return{
fetchTransactions:function(dateRange,cardId){
const cacheKey='transactions_'+(cardId||'all')+'_'+(dateRange?dateRange.start+'_'+dateRange.end:'12months');
const cachedData=cache.get(cacheKey);
if(cachedData&&(Date.now()-cachedData.timestamp<CACHE_TTL)){
return $q.resolve(cachedData.data);
}
const mockTransactions=generateMockTransactions();
let filteredTransactions=mockTransactions;
if(cardId){
filteredTransactions=filteredTransactions.filter(t=>t.cardId===cardId);
}
if(dateRange){
filteredTransactions=filteredTransactions.filter(function(t){
const tDate=new Date(t.transactionDate);
return tDate>=new Date(dateRange.start)&&tDate<=new Date(dateRange.end);
});
}
cache.put(cacheKey,{data:filteredTransactions,timestamp:Date.now()});
return $q.resolve(filteredTransactions);
}
};
function generateMockTransactions(){
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
const merchants=['Restaurant ABC','Gas Station XYZ','Store 123','Airline ABC','Cinema','Electric Company','Hospital','University','Online Store'];
const cards=['card1','card2','card3','card4'];
const transactions=[];
for(let month=0;month<12;month++){
for(let i=0;i<15;i++){
const date=new Date();
date.setMonth(date.getMonth()-month);
date.setDate(Math.floor(Math.random()*28)+1);
transactions.push({
transactionId:'txn_'+month+'_'+i,
cardId:cards[Math.floor(Math.random()*cards.length)],
amount:Math.random()*500+10,
category:categories[Math.floor(Math.random()*categories.length)],
merchantName:merchants[Math.floor(Math.random()*merchants.length)],
transactionDate:date,
description:'Transaction '+i
});
}
}
return transactions;
}
}]);
})();