(function(){
'use strict';
angular.module('creditCardApp').service('CategoryService',[function(){
var vm=this;
var categoryMap={'restaurant':'Food & Dining','grocery':'Food & Dining','cafe':'Food & Dining','gas':'Fuel','fuel':'Fuel','store':'Shopping','retail':'Shopping','flight':'Travel','hotel':'Travel','movie':'Entertainment','concert':'Entertainment','electric':'Utilities','water':'Utilities','hospital':'Healthcare','pharmacy':'Healthcare','school':'Education','university':'Education'};
vm.categorizeTransactions=function(transactions){
angular.forEach(transactions,function(txn){
if(!txn.category||txn.category===''){
var merchant=(txn.merchant||'').toLowerCase();
var desc=(txn.description||'').toLowerCase();
var foundCategory='Miscellaneous';
angular.forEach(categoryMap,function(cat,keyword){
if(merchant.indexOf(keyword)>-1||desc.indexOf(keyword)>-1){
foundCategory=cat;
}
});
txn.category=foundCategory;
}
});
return transactions;
};
vm.getCategories=function(){
return['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
};
}]);
})();