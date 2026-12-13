(function(){
'use strict';
angular.module('analyticsModule').service('CategorizationService',[function(){
const categoryKeywords={
'Food & Dining':['restaurant','cafe','food','dining','pizza','burger','starbucks'],
'Fuel':['gas','fuel','petrol','shell','bp','exxon'],
'Shopping':['store','shop','mall','amazon','walmart','target','clothing'],
'Travel':['airline','flight','hotel','booking','airbnb','uber','taxi'],
'Entertainment':['cinema','movie','theater','netflix','spotify','game'],
'Utilities':['electric','water','internet','phone','utility','bill'],
'Healthcare':['hospital','doctor','pharmacy','medical','health','clinic'],
'Education':['school','university','course','tuition','education','book'],
'Miscellaneous':[]
};
this.categorizeTransactions=function(transactions){
return transactions.map(function(transaction){
if(!transaction.category||transaction.category===''){
transaction.category=detectCategory(transaction.merchantName,transaction.description);
}
return transaction;
});
};
function detectCategory(merchantName,description){
const searchText=(merchantName+' '+description).toLowerCase();
for(const category in categoryKeywords){
const keywords=categoryKeywords[category];
for(let i=0;i<keywords.length;i++){
if(searchText.includes(keywords[i])){
return category;
}
}
}
return'Miscellaneous';
}
}]);
})();