(function(){
'use strict';
angular.module('creditCardApp').service('filterService',[function(){
this.applyFilters=function(transactions,criteria){
if(!criteria){
return transactions;
}
let filtered=transactions;
if(criteria.searchText){
const search=criteria.searchText.toLowerCase();
filtered=filtered.filter(function(t){
return t.merchantName.toLowerCase().includes(search)||t.description.toLowerCase().includes(search)||t.transactionId.toLowerCase().includes(search);
});
}
if(criteria.cardId){
filtered=filtered.filter(function(t){return t.cardId===criteria.cardId;});
}
if(criteria.category){
filtered=filtered.filter(function(t){return t.category===criteria.category;});
}
if(criteria.dateFrom){
filtered=filtered.filter(function(t){return new Date(t.date)>=new Date(criteria.dateFrom);});
}
if(criteria.dateTo){
filtered=filtered.filter(function(t){return new Date(t.date)<=new Date(criteria.dateTo);});
}
if(criteria.minAmount){
filtered=filtered.filter(function(t){return t.amount>=criteria.minAmount;});
}
if(criteria.maxAmount){
filtered=filtered.filter(function(t){return t.amount<=criteria.maxAmount;});
}
return filtered;
};
}]);
})();