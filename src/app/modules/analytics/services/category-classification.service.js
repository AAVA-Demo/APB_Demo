(function(){
'use strict';
angular.module('analyticsModule').service('CategoryClassificationService',['SPENDING_CATEGORIES',function(SPENDING_CATEGORIES){
var vm=this;
vm.classifyTransactions=function(transactions){
angular.forEach(transactions,function(txn){
if(!txn.category||txn.category===''){
txn.category=vm.classifyTransaction(txn);
}
});
return transactions;
};
vm.classifyTransaction=function(txn){
var merchant=(txn.merchantName||'').toLowerCase();
var desc=(txn.description||'').toLowerCase();
for(var i=0;i<SPENDING_CATEGORIES.length-1;i++){
var cat=SPENDING_CATEGORIES[i];
for(var j=0;j<cat.patterns.length;j++){
if(merchant.indexOf(cat.patterns[j])>-1||desc.indexOf(cat.patterns[j])>-1){
return cat.name;
}
}
}
return'Miscellaneous';
};
}]);
CategoryClassificationService.$inject=['SPENDING_CATEGORIES'];
})();