(function(){
'use strict';
angular.module('creditCardApp').service('CategoryService',[function(){
var vm=this;
var categoryKeywords={'Food & Dining':['restaurant','cafe','food','dining','pizza','burger'],'Fuel':['gas','fuel','petrol','diesel'],'Shopping':['store','shop','mall','retail','amazon','flipkart'],'Travel':['airline','flight','hotel','travel','uber','ola'],'Entertainment':['cinema','movie','theatre','netflix','spotify'],'Utilities':['electric','water','utility','bill','internet'],'Healthcare':['hospital','clinic','pharmacy','doctor','medical'],'Education':['university','school','college','education','course'],'Miscellaneous':['misc','other','general']};
vm.categorize=function(transactions){
angular.forEach(transactions,function(txn){
if(!txn.category||txn.category===''){
var merchant=(txn.merchant||'').toLowerCase();
var desc=(txn.description||'').toLowerCase();
var matched=false;
angular.forEach(categoryKeywords,function(keywords,cat){
if(!matched){
angular.forEach(keywords,function(kw){
if(merchant.indexOf(kw)!==-1||desc.indexOf(kw)!==-1){
txn.category=cat;
matched=true;
}
});
}
});
if(!matched){txn.category='Miscellaneous';}
}
});
return transactions;
};
}]);
})();