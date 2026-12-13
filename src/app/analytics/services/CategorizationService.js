(function(){
'use strict';
angular.module('creditCardApp.analytics').service('CategorizationService',CategorizationService);
CategorizationService.$inject=[];
function CategorizationService(){
var vm=this;
vm.categorizeTransactions=categorizeTransactions;
var categoryKeywords={'Food & Dining':['restaurant','starbucks','cafe','food','dining'],'Fuel':['shell','gas','fuel','petrol'],'Shopping':['amazon','walmart','shop','store','mall'],'Travel':['airline','delta','hotel','travel','uber'],'Entertainment':['netflix','movie','theater','entertainment'],'Utilities':['electric','water','utility','internet'],'Healthcare':['hospital','pharmacy','health','medical'],'Education':['university','school','education','tuition'],'Miscellaneous':[]};
function categorizeTransactions(transactions){
return transactions.map(function(txn){
if(!txn.category||txn.category===''){
txn.category=detectCategory(txn.merchantName,txn.description);
}
return txn;
});
}
function detectCategory(merchantName,description){
var text=(merchantName+' '+description).toLowerCase();
for(var category in categoryKeywords){
var keywords=categoryKeywords[category];
for(var i=0;i<keywords.length;i++){
if(text.indexOf(keywords[i])!==-1){
return category;
}
}
}
return'Miscellaneous';
}
}
})();