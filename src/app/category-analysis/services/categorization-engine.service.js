(function(){
'use strict';
angular.module('app.categoryAnalysis').service('CategorizationEngineService',[function(){
const self=this;
const CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
self.categorize=function(transaction){
if(transaction.category&&CATEGORIES.indexOf(transaction.category)>-1){
return transaction.category;
}
return 'Miscellaneous';
};
}]);
})();