(function(){
'use strict';
angular.module('spendingAnalyticsModule').service('CategorizationService',CategorizationService);
CategorizationService.$inject=['SPENDING_CATEGORIES'];
function CategorizationService(SPENDING_CATEGORIES){
this.categorizeTransactions=function(transactions){
return transactions.map(function(txn){
if(txn.category){
return txn;
}
for(let i=0;i<SPENDING_CATEGORIES.length-1;i++){
const cat=SPENDING_CATEGORIES[i];
const merchantLower=txn.merchantName.toLowerCase();
for(let j=0;j<cat.keywords.length;j++){
if(merchantLower.includes(cat.keywords[j])){
txn.category=cat.name;
return txn;
}
}
}
txn.category='Miscellaneous';
return txn;
});
};
}
})();