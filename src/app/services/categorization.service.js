(function(){
'use strict';
angular.module('creditCardApp').service('CategorizationService',['SPENDING_CATEGORIES',function(SPENDING_CATEGORIES){
var self=this;
self.categorizeTransactions=function(transactions){
return transactions.map(function(txn){
if(!txn.category||SPENDING_CATEGORIES.indexOf(txn.category)===-1){
txn.category='Miscellaneous';
}
return txn;
});
};
}]);
})();