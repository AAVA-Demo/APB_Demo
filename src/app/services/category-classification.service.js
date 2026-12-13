(function(){
'use strict';
angular.module('creditCardApp').service('CategoryClassificationService',[function(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.getCategories=function(){return categories;};
this.categorizeTransactions=function(transactions){return transactions.map(function(txn){if(!txn.category||categories.indexOf(txn.category)===-1){txn.category='Miscellaneous';}return txn;});};
}]);
})();