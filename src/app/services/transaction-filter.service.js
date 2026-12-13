(function(){
'use strict';
angular.module('creditCardApp').service('TransactionFilterService',[function(){
var service=this;
service.applyFilter=function(transactions,filter){
if(!transactions||transactions.length===0){
return[];
}
if(!filter){
return transactions;
}
var filtered=transactions.slice();
if(filter.cardIds&&filter.cardIds.length>0){
filtered=filtered.filter(function(t){return filter.cardIds.indexOf(t.cardId)!==-1;});
}
if(filter.startDate){
filtered=filtered.filter(function(t){return new Date(t.transactionDate)>=new Date(filter.startDate);});
}
if(filter.endDate){
filtered=filtered.filter(function(t){return new Date(t.transactionDate)<=new Date(filter.endDate);});
}
if(filter.category){
filtered=filtered.filter(function(t){return t.category===filter.category;});
}
if(filter.minAmount!==undefined){
filtered=filtered.filter(function(t){return t.amount>=filter.minAmount;});
}
if(filter.maxAmount!==undefined){
filtered=filtered.filter(function(t){return t.amount<=filter.maxAmount;});
}
return filtered;
};
}]);
})();