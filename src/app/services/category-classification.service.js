(function(){
'use strict';
angular.module('creditCardApp').factory('CategoryClassificationService',['$http','CategoryConstants',function($http,CategoryConstants){
return{
classifyTransactions:function(transactions){
return transactions.map(t=>{
if(!t.category||CategoryConstants.indexOf(t.category)===-1){
t.category='Miscellaneous';
}
return t;
});
}
};
}]);
})();