(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionCategorizerFactory',[function(){
var categoryKeywords={'Food & Dining':['restaurant','cafe','food','dining','eatery'],'Fuel':['gas','fuel','petrol','station'],'Shopping':['mall','store','shop','retail'],'Travel':['airline','hotel','travel','flight'],'Entertainment':['cinema','theater','movie','entertainment'],'Utilities':['electric','water','utility','bill'],'Healthcare':['pharmacy','clinic','hospital','health'],'Education':['school','college','university','education'],'Miscellaneous':['misc','other']};
return{
categorize:function(transactions){
return transactions.map(function(txn){
if(txn.category)return txn;
var desc=(txn.description||'').toLowerCase();
for(var cat in categoryKeywords){
var keywords=categoryKeywords[cat];
for(var i=0;i<keywords.length;i++){
if(desc.indexOf(keywords[i])!==-1){
txn.category=cat;
return txn;
}
}
}
txn.category='Miscellaneous';
return txn;
});
}
};
}]);
})();