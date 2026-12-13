(function(){
'use strict';
angular.module('dashboardModule').directive('responsiveGrid',['$window',function($window){
return{restrict:'A',link:function(scope,element,attrs){
const updateLayout=function(){
const width=$window.innerWidth;
if(width<768){
element.addClass('mobile-layout');
}else{
element.removeClass('mobile-layout');
}
};
updateLayout();
angular.element($window).on('resize',updateLayout);
scope.$on('$destroy',function(){
angular.element($window).off('resize',updateLayout);
});
}};
}]);
})();