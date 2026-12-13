(function(){
'use strict';
angular.module('analyticsModule').factory('CategorizationFactory',[function(){
var rules=[{pattern:/restaurant|cafe|dining|food/i,category:'Food & Dining'},{pattern:/gas|fuel|petrol/i,category:'Fuel'},{pattern:/shop|store|retail|amazon|walmart/i,category:'Shopping'},{pattern:/airline|hotel|travel|uber|lyft/i,category:'Travel'},{pattern:/movie|cinema|netflix|spotify|entertainment/i,category:'Entertainment'},{pattern:/electric|water|utility|internet|phone/i,category:'Utilities'},{pattern:/hospital|pharmacy|doctor|health/i,category:'Healthcare'},{pattern:/school|university|education|tuition/i,category:'Education'}];
return{categorize:function(transaction){
var merchant=(transaction.merchant||'').toLowerCase();
var description=(transaction.description||'').toLowerCase();
for(var i=0;i<rules.length;i++){
if(rules[i].pattern.test(merchant)||rules[i].pattern.test(description)){return rules[i].category;}}
return'Miscellaneous';
}};
}]);
})();