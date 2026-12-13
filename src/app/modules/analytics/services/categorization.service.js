(function(){
'use strict';
angular.module('creditCardApp.analytics').service('CategorizationService',[function(){
const self=this;
const categoryKeywords={
'Food & Dining':['restaurant','cafe','dining','food','pizza','burger'],
'Fuel':['gas','fuel','petrol','shell','exxon'],
'Shopping':['mall','store','shopping','clothing','amazon','ebay'],
'Travel':['airline','flight','hotel','travel','uber','lyft'],
'Entertainment':['cinema','movie','theater','netflix','spotify','game'],
'Utilities':['utility','electric','water','internet','phone','bill'],
'Healthcare':['pharmacy','hospital','doctor','medical','health'],
'Education':['school','university','course','book','tuition'],
'Miscellaneous':[]
};
self.categorizeTransactions=function(transactions){
return transactions.map(function(txn){
let category='Miscellaneous';
const searchText=(txn.merchant+' '+txn.description).toLowerCase();
for(const cat in categoryKeywords){
if(categoryKeywords[cat].some(kw=>searchText.includes(kw))){
category=cat;
break;
}
}
return Object.assign({},txn,{category:category});
});
};
}]);
})();