(function(){
'use strict';
angular.module('creditCardApp').service('CategoryService',[function(){
const self=this;
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
self.getCategories=function(){
return categories;
};
self.enrichWithCategories=function(transactions){
if(!transactions||!Array.isArray(transactions))return transactions;
return transactions.map(function(txn){
if(!txn.category||!categories.includes(txn.category)){
txn.category='Miscellaneous';
}
return txn;
});
};
}]);
})();