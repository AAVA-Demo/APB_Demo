(function(){
'use strict';
angular.module('categoryAnalyticsModule').factory('CategorizationEngineFactory',[function(){
var categories={FOOD_DINING:'Food & Dining',FUEL:'Fuel',SHOPPING:'Shopping',TRAVEL:'Travel',ENTERTAINMENT:'Entertainment',UTILITIES:'Utilities',HEALTHCARE:'Healthcare',EDUCATION:'Education',MISCELLANEOUS:'Miscellaneous'};
var rules=[{pattern:/restaurant|cafe|dining|food|mcdonald|burger|pizza/i,category:categories.FOOD_DINING},{pattern:/gas|fuel|petrol|shell|chevron/i,category:categories.FUEL},{pattern:/shop|store|retail|amazon|walmart|target|mall/i,category:categories.SHOPPING},{pattern:/airline|hotel|travel|uber|lyft|taxi|airbnb/i,category:categories.TRAVEL},{pattern:/movie|cinema|netflix|spotify|entertainment|concert|theater/i,category:categories.ENTERTAINMENT},{pattern:/electric|water|utility|internet|phone|verizon|att/i,category:categories.UTILITIES},{pattern:/hospital|pharmacy|doctor|health|medical|cvs|walgreens/i,category:categories.HEALTHCARE},{pattern:/school|university|education|tuition|college|coursera/i,category:categories.EDUCATION}];
return{categorizeTransactions:function(transactions){
return transactions.map(function(txn){
if(txn.category){return txn;}
var merchant=(txn.merchant||'').toLowerCase();
var description=(txn.description||'').toLowerCase();
for(var i=0;i<rules.length;i++){
if(rules[i].pattern.test(merchant)||rules[i].pattern.test(description)){
txn.category=rules[i].category;
return txn;
}}
txn.category=categories.MISCELLANEOUS;
return txn;
});
}};
}]);
})();