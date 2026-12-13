(function(){
'use strict';
angular.module('spendingAnalytics').service('CategoryClassificationService',CategoryClassificationService);
CategoryClassificationService.$inject=[];
function CategoryClassificationService(){
var service={classifyTransactions:classifyTransactions};
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
return service;
function classifyTransactions(transactions){
for(var i=0;i<transactions.length;i++){
if(!transactions[i].category||categories.indexOf(transactions[i].category)===-1){
transactions[i].category='Miscellaneous';
}
}
return transactions;
}
}
})();