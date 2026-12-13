(function(){
'use strict';
angular.module('spendingAnalytics').service('CategorizationService',['CATEGORIES',function(CATEGORIES){
this.categorizeTransactions=function(transactions){
return transactions.map(function(txn){
if(!txn.category){
txn.category='Miscellaneous';
}
return txn;
});
};
this.getCategories=function(){
return CATEGORIES;
};
}]);
})();