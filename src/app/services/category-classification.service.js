(function(){
'use strict';
angular.module('creditCardApp').service('CategoryClassificationService',[function(){
const CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.classifyTransactions=function(transactions){
return transactions.map(function(txn){
if(!txn.category||CATEGORIES.indexOf(txn.category)===-1){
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