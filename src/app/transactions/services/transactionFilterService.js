(function(){
'use strict';
angular.module('transactionModule').service('transactionFilterService',[function(){
this.applyFilters=function(transactions,criteria){
let filtered=transactions;
if(criteria.cardId){
filtered=filtered.filter(function(t){return t.cardId===criteria.cardId;});
}
if(criteria.startDate){
const start=new Date(criteria.startDate);
filtered=filtered.filter(function(t){return new Date(t.transactionDate)>=start;});
}
if(criteria.endDate){
const end=new Date(criteria.endDate);
filtered=filtered.filter(function(t){return new Date(t.transactionDate)<=end;});
}
if(criteria.merchantName){
const merchant=criteria.merchantName.toLowerCase();
filtered=filtered.filter(function(t){return t.merchantName.toLowerCase().includes(merchant);});
}
if(criteria.category){
filtered=filtered.filter(function(t){return t.category===criteria.category;});
}
if(criteria.minAmount!==undefined&&criteria.minAmount!==null){
filtered=filtered.filter(function(t){return t.amount>=criteria.minAmount;});
}
if(criteria.maxAmount!==undefined&&criteria.maxAmount!==null){
filtered=filtered.filter(function(t){return t.amount<=criteria.maxAmount;});
}
return filtered;
};
}]);
})();