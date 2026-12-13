(function(){
'use strict';
angular.module('creditCardApp').service('CategorizationService',[function(){
var self=this;
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
self.categorizeTransactions=function(transactions){
return transactions.map(function(txn){
if(!txn.category||categories.indexOf(txn.category)===-1){
txn.category='Miscellaneous';
}
return txn;
});
};
self.classifyAll=function(transactions){
return self.categorizeTransactions(transactions);
};
self.categorize=function(transactions){
return self.categorizeTransactions(transactions);
};
}]);
})();