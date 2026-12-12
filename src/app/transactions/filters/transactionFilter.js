(function(){
'use strict';
angular.module('transactionsModule').filter('transactionFilter',[function(){
return function(transactions,searchTerm,filterCard,filterCategory,filterDateFrom,filterDateTo){
if(!transactions)return[];
let filtered=transactions;
if(searchTerm){
const term=searchTerm.toLowerCase();
filtered=filtered.filter(function(txn){
return txn.merchant.toLowerCase().includes(term)||txn.description.toLowerCase().includes(term)||txn.transactionId.toLowerCase().includes(term);
});
}
if(filterCard){
filtered=filtered.filter(function(txn){
return txn.cardId===filterCard;
});
}
if(filterCategory){
filtered=filtered.filter(function(txn){
return txn.category===filterCategory;
});
}
if(filterDateFrom){
filtered=filtered.filter(function(txn){
return new Date(txn.transactionDate)>=new Date(filterDateFrom);
});
}
if(filterDateTo){
filtered=filtered.filter(function(txn){
return new Date(txn.transactionDate)<=new Date(filterDateTo);
});
}
return filtered;
};
}]);
})();