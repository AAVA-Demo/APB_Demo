(function(){
'use strict';
angular.module('creditCardApp').service('transactionFilterService',[function(){
this.applyFilters=function(transactions,filters){
let filtered=transactions;
if(filters.cardId){
filtered=filtered.filter(function(txn){
return txn.cardId===filters.cardId;
});
}
if(filters.fromDate){
const fromDate=new Date(filters.fromDate);
filtered=filtered.filter(function(txn){
return new Date(txn.transactionDate)>=fromDate;
});
}
if(filters.toDate){
const toDate=new Date(filters.toDate);
filtered=filtered.filter(function(txn){
return new Date(txn.transactionDate)<=toDate;
});
}
return filtered;
};
}]);
})();