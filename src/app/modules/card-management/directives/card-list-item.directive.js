(function(){
'use strict';
angular.module('cardManagement').directive('cardListItem',[function(){
return{
restrict:'E',
scope:{
card:'=',
onSelect:'&'
},
templateUrl:'src/app/modules/card-management/views/card-list-item.html'
};
}]);
})();