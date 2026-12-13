(function(){
'use strict';
angular.module('dashboardModule').factory('DataAggregationFactory',['$http','$q',function($http,$q){
return{aggregateCardData:function(){
return $http.get('/api/cards/summary').then(function(response){
return response.data;
},function(error){
return $q.reject(error);
});
}};
}]);
})();