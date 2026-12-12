(function(){
'use strict';
angular.module('transactionModule').filter('transactionFilter',[function(){
return function(transactions,filters){
if(!filters)return transactions;
var filtered=transactions;
if(filters.cardId){
filtered=filtered.filter(function(txn){
return txn.cardId===filters.cardId;
});
}
if(filters.dateFrom){
var fromDate=new Date(filters.dateFrom);
filtered=filtered.filter(function(txn){
return new Date(txn.transactionDate)>=fromDate;
});
}
if(filters.dateTo){
var toDate=new Date(filters.dateTo);
filtered=filtered.filter(function(txn){
return new Date(txn.transactionDate)<=toDate;
});
}
if(filters.minAmount){
filtered=filtered.filter(function(txn){
return txn.amount>=parseFloat(filters.minAmount);
});
}
if(filters.maxAmount){
filtered=filtered.filter(function(txn){
return txn.amount<=parseFloat(filters.maxAmount);
});
}
if(filters.searchText){
var searchLower=filters.searchText.toLowerCase();
filtered=filtered.filter(function(txn){
return(txn.merchantName&&txn.merchantName.toLowerCase().indexOf(searchLower)>-1)||
(txn.description&&txn.description.toLowerCase().indexOf(searchLower)>-1);
});
}
return filtered;
};
}]);
})();