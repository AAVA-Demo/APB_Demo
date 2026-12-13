(function(){
'use strict';
angular.module('transactionModule').service('paginationService',[function(){
this.paginate=function(data,currentPage,pageSize){
const startIndex=(currentPage-1)*pageSize;
const endIndex=startIndex+pageSize;
return data.slice(startIndex,endIndex);
};
this.getTotalPages=function(totalItems,pageSize){
return Math.ceil(totalItems/pageSize);
};
}]);
})();