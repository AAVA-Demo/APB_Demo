(function(){
'use strict';
angular.module('creditCardApp').service('CategorySpendingService',['$http','$q',function($http,$q){
var apiBase='/api/analytics/category-spending';
this.getCategorySpending=function(){
return $http.get(apiBase).then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
};
}]);
})();