(function(){
'use strict';
angular.module('creditCardApp').service('KPIService',['$http','$q',function($http,$q){
var apiBase='/api/dashboard/kpis';
this.getKPIData=function(){
return $http.get(apiBase).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();