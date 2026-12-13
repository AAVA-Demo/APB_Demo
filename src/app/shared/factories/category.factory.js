(function(){
'use strict';
angular.module('creditCardApp').factory('CategoryFactory',['$http','$q',function($http,$q){
const API_BASE='/api/categories';
return{
getCategories:function(){
return $http.get(API_BASE).then(function(response){
return response.data;
}).catch(function(error){
return $q.reject(error);
});
}
};
}]);
})();