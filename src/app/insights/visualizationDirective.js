(function(){
'use strict';
angular.module('creditCardApp')
.directive('visualizationDirective',[function(){
return{
restrict:'E',
scope:{data:'=',type:'@'},
template:'<canvas id="{{chartId}}"></canvas>',
link:function(scope,element,attrs){
scope.chartId='viz-'+Math.random().toString(36).substr(2,9);
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(!newData)return;
if(chart){chart.destroy();}
var config={
type:scope.type||'bar',
data:{
labels:newData.labels||[],
datasets:[{label:'Spending',data:newData.data||[],backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'],borderColor:'#007bff',borderWidth:2}]
},
options:{responsive:true,maintainAspectRatio:false,legend:{display:true}}
};
chart=new Chart(ctx,config);
},true);
scope.$on('$destroy',function(){
if(chart){chart.destroy();}
});
}
};
}]);
})();