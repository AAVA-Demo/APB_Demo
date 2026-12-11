(function(){
'use strict';
angular.module('creditCardApp').directive('chartDirective',[function(){
return{
restrict:'A',scope:{chartConfig:'='},link:function(scope,element,attrs){
var canvas=document.createElement('canvas');
element.append(canvas);
var ctx=canvas.getContext('2d');
var chart=null;
scope.$watch('chartConfig',function(newConfig){
if(newConfig){
if(chart){
chart.destroy();
}
chart=new Chart(ctx,newConfig);
}
},true);
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();