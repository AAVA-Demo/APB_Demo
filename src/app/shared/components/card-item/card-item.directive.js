(function(){
'use strict';
angular.module('creditCardApp').directive('cardItem',[function(){return{restrict:'E',scope:{card:'=',onSelect:'&'},templateUrl:'src/app/shared/components/card-item/card-item.html',link:function(scope){scope.handleClick=function(){scope.onSelect();};}};}]);
})();