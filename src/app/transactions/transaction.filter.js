(function(){
'use strict';
angular.module('transactionManagement').filter('transactionFilter',[function(){
return function(transactions,searchText){
if(!searchText){return transactions;}
var filtered=[];
var lowerSearch=searchText.toLowerCase();
angular.forEach(transactions,function(txn){
if((txn.merchant||'').toLowerCase().indexOf(lowerSearch)!==-1||(txn.category||'').toLowerCase().indexOf(lowerSearch)!==-1||(txn.description||'').toLowerCase().indexOf(lowerSearch)!==-1||String(txn.amount).indexOf(lowerSearch)!==-1){
filtered.push(txn);
}
});
return filtered;
};
}]);
})();