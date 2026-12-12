(function(){
'use strict';
angular.module('creditCardApp').service('CategoryMappingService',[function(){
var self=this;
var categoryKeywords={
'Food & Dining':['restaurant','cafe','food','dining','coffee'],
'Fuel':['gas','fuel','petrol','station'],
'Shopping':['mall','store','shop','retail','clothes'],
'Travel':['airline','flight','hotel','travel','booking'],
'Entertainment':['cinema','movie','theater','entertainment','concert'],
'Utilities':['electric','water','utility','bill','internet'],
'Healthcare':['pharmacy','hospital','clinic','doctor','medical'],
'Education':['university','school','college','education','tuition'],
'Miscellaneous':['misc','other','general']
};
self.categorize=function(transaction){
if(transaction.category){
return transaction.category;
}
var desc=(transaction.description||'').toLowerCase();
var merchant=(transaction.merchantName||'').toLowerCase();
for(var cat in categoryKeywords){
for(var i=0;i<categoryKeywords[cat].length;i++){
if(desc.indexOf(categoryKeywords[cat][i])>-1||merchant.indexOf(categoryKeywords[cat][i])>-1){
return cat;
}
}
}
return'Miscellaneous';
};
}]);
})();