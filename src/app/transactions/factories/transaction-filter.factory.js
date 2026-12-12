(function(){
'use strict';
angular.module('transactionManagement').factory('TransactionFilterFactory',TransactionFilterFactory);
function TransactionFilterFactory(){
return{
applyFilters:function(transactions,filterCriteria){
if(!filterCriteria)return transactions;
let filtered=transactions;
if(filterCriteria.startDate){
const startDate=new Date(filterCriteria.startDate);
filtered=filtered.filter(function(t){return new Date(t.transactionDate)>=startDate;});
}
if(filterCriteria.endDate){
const endDate=new Date(filterCriteria.endDate);
filtered=filtered.filter(function(t){return new Date(t.transactionDate)<=endDate;});
}
if(filterCriteria.cardIds&&filterCriteria.cardIds.length>0){
filtered=filtered.filter(function(t){return filterCriteria.cardIds.indexOf(t.cardId)!==-1;});
}
if(filterCriteria.merchantName){
const merchant=filterCriteria.merchantName.toLowerCase();
filtered=filtered.filter(function(t){return t.merchantName.toLowerCase().indexOf(merchant)!==-1;});
}
if(filterCriteria.minAmount!==undefined&&filterCriteria.minAmount!==null){
filtered=filtered.filter(function(t){return t.amount>=filterCriteria.minAmount;});
}
if(filterCriteria.maxAmount!==undefined&&filterCriteria.maxAmount!==null){
filtered=filtered.filter(function(t){return t.amount<=filterCriteria.maxAmount;});
}
return filtered;
}
};
}
})();