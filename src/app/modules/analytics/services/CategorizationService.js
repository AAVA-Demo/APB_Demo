(function(){
'use strict';
angular.module('analyticsModule').service('CategorizationService',CategorizationService);
CategorizationService.$inject=['$http','$q'];
function CategorizationService($http,$q){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.categorizeTransaction=function(transaction){
if(transaction.category&&categories.indexOf(transaction.category)!==-1){
return transaction.category;}
return'Miscellaneous';};
this.getCategories=function(){
return categories;};}
})();