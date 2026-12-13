(function(){
'use strict';
angular.module('creditCardApp').service('SpendAnalysisService',['$http','$q',function($http,$q){
var apiBase='/api/cards';
this.getSpendAnalysis=function(cardId){
return $http.get(apiBase+'/'+cardId+'/spend').then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();