(function(){
'use strict';
angular.module('creditCard.transactions').filter('transactionFilter',[function(){
return function(transactions,searchText){
if(!searchText){
return transactions;
}
const search=searchText.toLowerCase();
return transactions.filter(function(txn){
return(txn.merchantName&&txn.merchantName.toLowerCase().indexOf(search)!==-1)||(txn.description&&txn.description.toLowerCase().indexOf(search)!==-1)||(txn.category&&txn.category.toLowerCase().indexOf(search)!==-1);
});
};
}]);
})();