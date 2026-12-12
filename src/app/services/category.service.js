(function(){
'use strict';
angular.module('creditCardApp').service('CategoryService',CategoryService);
CategoryService.$inject=['$http','$q'];
function CategoryService($http,$q){
const API_BASE='/api/categories';
this.getCategories=function(){
const deferred=$q.defer();
$http.get(API_BASE).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.getMockCategories=function(){
return['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
};
}
})();