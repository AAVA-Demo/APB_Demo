(function(){
'use strict';
angular.module('creditCardApp').filter('transactionFilter',function(){
return function(transactions,filter){
if(!filter)return transactions;
var filtered=transactions;
if(filter.cardId){
filtered=filtered.filter(function(t){return t.cardId===filter.cardId;});
}
if(filter.startDate){
filtered=filtered.filter(function(t){return new Date(t.transactionDate)>=new Date(filter.startDate);});
}
if(filter.endDate){
filtered=filtered.filter(function(t){return new Date(t.transactionDate)<=new Date(filter.endDate);});
}
if(filter.minAmount){
filtered=filtered.filter(function(t){return t.amount>=filter.minAmount;});
}
if(filter.maxAmount){
filtered=filtered.filter(function(t){return t.amount<=filter.maxAmount;});
}
if(filter.searchText){
var search=filter.searchText.toLowerCase();
filtered=filtered.filter(function(t){
return(t.merchantName&&t.merchantName.toLowerCase().indexOf(search)!==-1)||(t.description&&t.description.toLowerCase().indexOf(search)!==-1);
});
}
return filtered;
};
});
})();