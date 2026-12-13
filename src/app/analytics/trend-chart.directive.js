(function(){
'use strict';
angular.module('analyticsModule').directive('trendChart',[function(){
return{
restrict:'E',
scope:{chartData:'='},
template:'<canvas id="trendChart" width="400" height="200"></canvas>',
link:function(scope,element){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('chartData',function(newData){
if(newData){
if(chart)chart.destroy();
chart=new Chart(ctx,{type:'line',data:newData,options:{responsive:true,maintainAspectRatio:true,scales:{y:{beginAtZero:true}}}});
}
});
}
};
}]);
})();