(function(){
'use strict';
angular.module('app.analytics').directive('spendingChart',[function(){
return{
restrict:'E',
scope:{data:'=',chartType:'@'},
template:'<canvas id="{{canvasId}}"></canvas>',
link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
let chart=null;
const renderChart=function(){
if(!scope.data){return;}
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
if(chart){chart.destroy();}
if(scope.chartType==='monthly'){
const labels=scope.data.map(d=>d.month);
const values=scope.data.map(d=>d.totalSpend);
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:values,borderColor:'#007bff',backgroundColor:'rgba(0,123,255,0.1)',fill:true}]},options:{responsive:true,maintainAspectRatio:true}});
}else if(scope.chartType==='category'){
const labels=scope.data.map(d=>d.category);
const values=scope.data.map(d=>d.totalSpend);
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:true}});
}
};
scope.$watch('data',function(newVal){
if(newVal){renderChart();}
},true);
scope.$on('$destroy',function(){
if(chart){chart.destroy();}
});
}
};
}]);
})();