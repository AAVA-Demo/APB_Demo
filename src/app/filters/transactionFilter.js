(function(){
'use strict';
angular.module('creditCardApp').filter('transactionFilter',[function(){
return function(transactions,filters){
if(!filters)return transactions;
var filtered=transactions;
if(filters.startDate){
filtered=filtered.filter(function(txn){
return new Date(txn.transactionDate)>=new Date(filters.startDate);
});
}
if(filters.endDate){
filtered=filtered.filter(function(txn){
return new Date(txn.transactionDate)<=new Date(filters.endDate);
});
}
if(filters.cardId){
filtered=filtered.filter(function(txn){
return txn.cardId===filters.cardId;
});
}
if(filters.category){
filtered=filtered.filter(function(txn){
return txn.category===filters.category;
});
}
return filtered;
};
}]);
})();